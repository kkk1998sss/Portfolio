import React, { useRef, useState } from 'react'
import './jobfit.css'

const AGENT_URL = process.env.REACT_APP_JOBFIT_AGENT_URL || 'http://127.0.0.1:8000'

const parseEventBlock = (block) => {
  let eventName = 'message'
  let dataText = ''

  block.split('\n').forEach((line) => {
    if (line.startsWith('event:')) eventName = line.slice(6).trim()
    if (line.startsWith('data:')) dataText += line.slice(5).trim()
  })

  if (!dataText) return null

  try {
    return { eventName, data: JSON.parse(dataText) }
  } catch {
    return null
  }
}

export default function JobFit() {
  const [jobDescription, setJobDescription] = useState('')
  const [status, setStatus] = useState('')
  const [output, setOutput] = useState(null)
  const [error, setError] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const abortRef = useRef(null)

  const runJobFit = async (event) => {
    event.preventDefault()
    setStatus('Starting')
    setOutput(null)
    setError('')

    if (jobDescription.trim().length < 20) {
      setStatus('')
      setError('Enter at least 20 characters from a job description.')
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    setIsRunning(true)

    try {
      const response = await fetch(`${AGENT_URL}/v1/runs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job_description: jobDescription }),
        signal: controller.signal,
      })

      if (!response.ok) {
        const body = await response.json()
        throw new Error(body.message || 'The JobFit service returned an error.')
      }

      if (!response.body) throw new Error('Streaming is not supported by this browser.')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const blocks = buffer.split('\n\n')
        buffer = blocks.pop() || ''

        blocks.forEach((block) => {
          const parsed = parseEventBlock(block)
          if (!parsed) return

          const payload = parsed.data.data || {}

          if (parsed.eventName === 'step') {
            setStatus(payload.status || 'Processing')
          } else if (parsed.eventName === 'token') {
            try {
              setOutput(JSON.parse(payload.text || '{}'))
            } catch {
              setOutput(null)
            }
          } else if (parsed.eventName === 'done') {
            setStatus('Complete')
          } else if (parsed.eventName === 'error') {
            setStatus('Stopped')
            setError(payload.message || 'The run could not be completed.')
          }
        })
      }
    } catch (caughtError) {
      if (caughtError.name !== 'AbortError') {
        setStatus('Stopped')
        setError(caughtError.message || 'Could not connect to JobFit.')
      }
    } finally {
      setIsRunning(false)
      abortRef.current = null
    }
  }

  const stopRun = () => {
    abortRef.current?.abort()
    setStatus('Stopped')
  }

  return (
    <section id="jobfit" className="jobfit">
      <h5>Try the demo</h5>
      <h2>JobFit</h2>

      <div className="container jobfit__container">
        <form className="jobfit__form" onSubmit={runJobFit}>
          <label htmlFor="job-description">Job description</label>
          <textarea
            id="job-description"
            name="job-description"
            rows="10"
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste an untrusted job description here"
            disabled={isRunning}
            required
          />
          <div className="jobfit__actions">
            <button type="submit" className="btn btn-primary" disabled={isRunning || jobDescription.trim().length < 20}>
              {isRunning ? 'Running...' : 'Analyze job'}
            </button>
            {isRunning && (
              <button type="button" className="btn" onClick={stopRun}>Stop</button>
            )}
          </div>
        </form>

        <div className="jobfit__output" aria-live="polite" aria-busy={isRunning}>
          <div className="jobfit__status">
            <span>Status</span>
            <strong>{status || 'Ready'}</strong>
          </div>
          {error && <p className="jobfit__error" role="alert">{error}</p>}
          {output && (
            <div className="jobfit__result">
              <div className="jobfit__result-title">
                <span>Role</span>
                <strong>{output.title || 'Software Engineer'}</strong>
              </div>
              {output.company && (
                <p className="jobfit__company">Company: {output.company}</p>
              )}
              {output.skills?.length > 0 && (
                <div className="jobfit__skills">
                  <span>Skills</span>
                  <div>
                    {output.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              )}
              {output.responsibilities?.length > 0 && (
                <div className="jobfit__responsibilities">
                  <span>Responsibilities</span>
                  <ul>
                    {output.responsibilities.map((item, index) => (
                      <li key={`${item}-${index}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { FiArrowUpRight, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { certificates } from '../../certificates'
import DetailDialog from '../DetailDialog'

export default function Certificates() {
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState(null)
  const visible = expanded ? certificates : certificates.slice(0, 3)

  return (
    <section id="certificates" className="wrap block-section" aria-labelledby="cert-title">
      <div className="section-head">
        <h2 id="cert-title">Certificates</h2>
        <button className="text-button" type="button" aria-controls="cert-list" aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer' : 'View all ' + certificates.length + ' certificates'}
          {expanded ? <FiChevronUp aria-hidden="true" /> : <FiChevronDown aria-hidden="true" />}
        </button>
      </div>
      <div className="cards" id="cert-list">
        {visible.map(cert => (
          <button type="button" className="certificate" key={cert.id} aria-haspopup="dialog"
            onClick={() => setSelected(cert)}>
            <img src={cert.image} loading="lazy" alt="" />
            <span>{cert.title} <FiArrowUpRight aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      {selected && (
        <DetailDialog title={selected.title} onDismiss={() => setSelected(null)}>
          <img className="certificate-image" src={selected.image} alt={selected.title + ' certificate for Anup Pandey'} />
          <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn primary">
            Open credential <FiArrowUpRight aria-hidden="true" />
          </a>
        </DetailDialog>
      )}
    </section>
  )
}

import React from "react"

import COMPANY_ICONS from "../data/company-icons"

// A company's favicon when we have one, otherwise a monogram of its initial.
// Keeps every company visually tagged without shipping a wrong or broken icon.
const CompanyIcon = ({ name, className = "" }) => {
  const src = COMPANY_ICONS[name]
  if (src) {
    return (
      <img className={`co-icon ${className}`} src={src} alt="" width="18" height="18" />
    )
  }
  const initial =
    (name || "").replace(/[^A-Za-z0-9]/g, "").charAt(0).toUpperCase() || "?"
  return (
    // The letter is drawn by CSS (::before), so it is not part of the text of
    // the heading or label around the icon ("Pprivately.ai" before 2026-11-30).
    <span className={`co-icon co-icon--mono ${className}`} data-initial={initial} aria-hidden="true" />
  )
}

export default CompanyIcon

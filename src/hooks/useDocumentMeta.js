import { useEffect } from 'react'
import { businessConfig } from '../config/businessConfig'

export function useDocumentMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${businessConfig.brandName}` : businessConfig.brandName
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', description)
    }
  }, [title, description])
}

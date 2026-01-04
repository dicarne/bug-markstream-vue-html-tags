import { useAttrs } from 'vue'

export function useCustomTag() {
  const attrs = useAttrs()
  return attrs as {
    node: {
      attrs: any[] | null
      content: string
      loaded: boolean
      raw: string
      tag: string
      type: string
    }
  }
}

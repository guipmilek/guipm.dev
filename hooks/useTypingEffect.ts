import { useEffect, useState } from 'react'

interface UseTypingEffectProps {
  text: string
  speed?: number
  delay?: number
  onComplete?: () => void
}

export function useTypingEffect({
  text,
  speed = 50,
  delay = 0,
  onComplete,
}: UseTypingEffectProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    let characterIndex = 0

    const startTyping = () => {
      const typeNextCharacter = () => {
        if (characterIndex < text.length) {
          setDisplayedText(text.slice(0, characterIndex + 1))
          characterIndex++
          timeout = setTimeout(typeNextCharacter, speed)
        } else {
          setIsComplete(true)
          onComplete?.()
        }
      }

      timeout = setTimeout(typeNextCharacter, delay)
    }

    startTyping()

    return () => clearTimeout(timeout)
  }, [text, speed, delay, onComplete])

  return { displayedText, isComplete }
}

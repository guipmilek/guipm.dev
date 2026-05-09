import { useCallback, useState } from 'react'

export interface TerminalCommand {
  input: string
  output: string
  isError?: boolean
  timestamp: number
}

interface UseTerminalProps {
  onCommand?: (command: string) => void
}

export function useTerminal({ onCommand }: UseTerminalProps = {}) {
  const [history, setHistory] = useState<TerminalCommand[]>([])
  const [currentInput, setCurrentInput] = useState('')
  const [commandIndex, setCommandIndex] = useState(-1)

  const commands: Record<string, (args: string[]) => string> = {
    help: () => `
Available commands:
  ls              List contents
  cd [folder]     Navigate to folder
  cat [file]      View file contents
  clear           Clear terminal
  help            Show this help message
  whoami          Display profile info
    `,
    ls: () => `
USER PROFILE     /home/guipm
WORK LOG         /projects
PROJECT FILES    /stack
COMMUNICATIONS   /contact
    `,
    cd: (args) => {
      if (!args.length) return 'cd: missing argument'
      const folder = args[0].toLowerCase()
      if (['about', 'projects', 'stack', 'contact'].includes(folder)) {
        return `Switched to /home/guipm/${folder}`
      }
      return `cd: no such directory: ${folder}`
    },
    cat: (args) => {
      if (!args.length) return 'cat: missing argument'
      const file = args[0].toLowerCase()
      if (file === 'readme.md') {
        return `
Full-stack developer specializing in React, Next.js, and Node.js
Passionate about building scalable applications with modern technologies
        `
      }
      return `cat: ${file}: No such file or directory`
    },
    whoami: () => 'Guilherme Preveda Milek // Full-stack Developer',
    clear: () => '',
  }

  const executeCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim()
      if (!trimmed) return

      const [command, ...args] = trimmed.split(' ')
      const lowerCommand = command.toLowerCase()

      let output = ''
      let isError = false

      if (lowerCommand === 'clear') {
        setHistory([])
        setCurrentInput('')
        setCommandIndex(-1)
        return
      }

      if (commands[lowerCommand]) {
        output = commands[lowerCommand](args)
      } else {
        output = `command not found: ${command}`
        isError = true
      }

      const newCommand: TerminalCommand = {
        input: trimmed,
        output,
        isError,
        timestamp: Date.now(),
      }

      setHistory((prev) => [...prev, newCommand])
      setCurrentInput('')
      setCommandIndex(-1)
      onCommand?.(trimmed)
    },
    [onCommand]
  )

  const getPreviousCommand = useCallback(() => {
    if (history.length === 0) return
    const newIndex = commandIndex + 1
    if (newIndex < history.length) {
      setCommandIndex(newIndex)
      setCurrentInput(history[history.length - 1 - newIndex].input)
    }
  }, [history, commandIndex])

  const getNextCommand = useCallback(() => {
    if (commandIndex <= 0) {
      setCommandIndex(-1)
      setCurrentInput('')
      return
    }
    const newIndex = commandIndex - 1
    setCommandIndex(newIndex)
    setCurrentInput(history[history.length - 1 - newIndex].input)
  }, [history, commandIndex])

  return {
    history,
    currentInput,
    setCurrentInput,
    executeCommand,
    getPreviousCommand,
    getNextCommand,
  }
}

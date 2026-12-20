import {
  Box,
  Camera,
  CircuitBoard,
  Code2,
  Cpu,
  Globe,
  HardDrive,
  Headphones,
  Keyboard,
  Laptop,
  Layers,
  Mic,
  Mouse,
  Printer,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Speaker,
  Terminal,
  Wrench,
  Zap,
  Bot,
} from 'lucide-react'
import type { ServiceItem, SetupItem } from '../data/types'

export function SetupIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: SetupItem['icon']
  className?: string
}) {
  switch (name) {
    case 'cpu':
      return <Cpu className={className} />
    case 'laptop':
      return <Laptop className={className} />
    case 'server':
      return <Server className={className} />
    case 'circuit':
      return <CircuitBoard className={className} />
    case 'smartphone':
      return <Smartphone className={className} />
    case 'printer':
      return <Printer className={className} />
    case 'speaker':
      return <Speaker className={className} />
    case 'keyboard':
      return <Keyboard className={className} />
    case 'mouse':
      return <Mouse className={className} />
    case 'mic':
      return <Mic className={className} />
    case 'camera':
      return <Camera className={className} />
    case 'headphones':
      return <Headphones className={className} />
    case 'sparkles':
      return <Sparkles className={className} />
    case 'bot':
      return <Bot className={className} />
    case 'terminal':
      return <Terminal className={className} />
    case 'code':
      return <Code2 className={className} />
    case 'layers':
      return <Layers className={className} />
    case 'zap':
      return <Zap className={className} />
  }
}

export function ServiceIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: ServiceItem['icon']
  className?: string
}) {
  switch (name) {
    case 'globe':
      return <Globe className={className} />
    case 'bot':
      return <Bot className={className} />
    case 'shield':
      return <Shield className={className} />
    case 'server':
      return <Server className={className} />
    case 'cpu':
      return <Cpu className={className} />
    case 'sparkles':
      return <Sparkles className={className} />
    case 'hard-drive':
      return <HardDrive className={className} />
    case 'terminal':
      return <Terminal className={className} />
    case 'code':
      return <Code2 className={className} />
    case 'box':
      return <Box className={className} />
    case 'wrench':
      return <Wrench className={className} />
  }
}

import { Capacitor } from '@capacitor/core'
import { useState, type ReactNode } from 'react'
import { NativeAppIntro } from './NativeAppIntro'

const STORAGE_KEY = 'austul-native-intro-v1'

function introDone(): boolean {
  if (!Capacitor.isNativePlatform()) return true
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return true
  }
}

export function NativeIntroGate({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(introDone)

  const finish = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
    setDone(true)
  }

  if (!done) return <NativeAppIntro onFinish={finish} />
  return children
}
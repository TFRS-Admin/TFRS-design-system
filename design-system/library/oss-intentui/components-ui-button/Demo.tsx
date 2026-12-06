"use client"

import { Button } from './Component'

export default function ButtonBasicDemo() {
  return <Button onPress={() => alert("Pressed")}>Label</Button>
}

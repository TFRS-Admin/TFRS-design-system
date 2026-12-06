import { TextAnimate } from './Component'

export default function Demo() {
  return <TextAnimate className="p-8 text-3xl" animation="blurInUp" by="word">Animated text appears word by word</TextAnimate>
}

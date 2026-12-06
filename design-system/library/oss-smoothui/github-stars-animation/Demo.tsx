"use client";

import GitHubStarsAnimation from './Component';

export default function GitHubStarsAnimationDemo() {
  return (
    <GitHubStarsAnimation
      maxAvatars={5}
      owner="educlopez"
      repo="smoothui"
      showAvatars
    />
  );
}

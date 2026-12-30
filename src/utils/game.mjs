export function chooseImage(images, previousId, random = Math.random) {
  const candidates = images.filter(image => image.id !== previousId)
  if (!candidates.length) return null
  return candidates[Math.min(candidates.length - 1, Math.floor(random() * candidates.length))]
}

export function remainingSeconds(deadline, now) {
  return Math.max(0, Math.ceil((deadline - now) / 1000))
}

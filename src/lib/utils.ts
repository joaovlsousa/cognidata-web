import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function maskCRP(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 7)
    .replace(/(\d{2})(\d)/, '$1/$2')
}

export function maskPhone(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
}

export function maskCpf(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

export function compareObjectValues<T extends object>(
  objA: T,
  objB: T,
  keys?: (keyof T)[]
): boolean {
  if (keys) {
    return keys.every((key) => objA[key] === objB[key])
  }

  const objKeys = Object.keys(objA) as (keyof T)[]

  return objKeys.every((key) => objA[key] === objB[key])
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatDuration(durationInSeconds: number): string {
  const minutes = Math.floor(durationInSeconds / 60)
  const seconds = durationInSeconds % 60

  return minutes > 0
    ? `${minutes}min ${seconds.toString().padStart(2, '0')}s`
    : `${seconds.toString().padStart(2, '0')}s`
}

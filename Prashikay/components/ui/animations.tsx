"use client"

import type React from "react"

import { cn } from "@/lib/utils"

interface AnimationProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function FadeIn({ children, className, delay = 0 }: AnimationProps) {
  return (
    <div className={cn("animate-fade-in", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function FadeInUp({ children, className, delay = 0 }: AnimationProps) {
  return (
    <div className={cn("animate-fade-in-up", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function SlideInLeft({ children, className, delay = 0 }: AnimationProps) {
  return (
    <div className={cn("animate-slide-in-left", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function SlideInRight({ children, className, delay = 0 }: AnimationProps) {
  return (
    <div className={cn("animate-slide-in-right", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function ScaleIn({ children, className, delay = 0 }: AnimationProps) {
  return (
    <div className={cn("animate-scale-in", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

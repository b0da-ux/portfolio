import React from 'react';
import {
  IconBrandBehance,
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconDownload,
} from '@tabler/icons-react';

interface IconProps {
  size?: number;
  className?: string;
}

const STROKE = 1.75;

/**
 * Unified Medium Rounded-Outline Icon Suite powered by @tabler/icons-react
 * All icons share identical 24×24 optical geometry, soft rounded corners/caps, and refined 1.75px Medium stroke.
 */
export function FacebookIcon({ size = 18, className = '' }: IconProps) {
  return <IconBrandFacebook size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

export function InstagramIcon({ size = 18, className = '' }: IconProps) {
  return <IconBrandInstagram size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

export function LinkedInIcon({ size = 18, className = '' }: IconProps) {
  return <IconBrandLinkedin size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

export function BehanceIcon({ size = 18, className = '' }: IconProps) {
  return <IconBrandBehance size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

export function GitHubIcon({ size = 18, className = '' }: IconProps) {
  return <IconBrandGithub size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

export function WhatsAppIcon({ size = 18, className = '' }: IconProps) {
  return <IconBrandWhatsapp size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

export function DownloadCvIcon({ size = 18, className = '' }: IconProps) {
  return <IconDownload size={size} stroke={STROKE} className={className} aria-hidden="true" />;
}

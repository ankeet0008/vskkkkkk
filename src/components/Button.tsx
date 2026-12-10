import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type ButtonVariant = 'primary' | 'secondary' | 'outline-dark';

interface BaseButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
  arrowName?: string;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseButtonProps {
  to: string;
  href?: never;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
}

interface AnchorButtonProps extends BaseButtonProps {
  href: string;
  to?: never;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps extends BaseButtonProps {
  to?: never;
  href?: never;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  showArrow = true,
  arrowName = 'arrow_forward',
  ariaLabel,
  ...rest
}) => {
  const elRef = useRef<HTMLElement | null>(null);
  const wipeRef = useRef<HTMLSpanElement | null>(null);
  const arrowRef = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const el = elRef.current;
      if (!el || prefersReducedMotion || isTouch) return;

      xToRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      yToRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    },
    { scope: elRef, dependencies: [prefersReducedMotion, isTouch] }
  );

  const handleMouseEnter = () => {
    if (prefersReducedMotion) return;
    if (wipeRef.current) {
      gsap.killTweensOf(wipeRef.current);
      gsap.set(wipeRef.current, { transformOrigin: 'left center' });
      gsap.to(wipeRef.current, {
        scaleX: 1,
        duration: 0.35,
        ease: 'power3.out',
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 4,
        duration: 0.3,
        ease: 'power3.out',
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || isTouch || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    xToRef.current?.(gsap.utils.clamp(-6, 6, relX * 12));
    yToRef.current?.(gsap.utils.clamp(-6, 6, relY * 12));
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion) return;
    if (wipeRef.current) {
      gsap.killTweensOf(wipeRef.current);
      gsap.set(wipeRef.current, { transformOrigin: 'right center' });
      gsap.to(wipeRef.current, {
        scaleX: 0,
        duration: 0.32,
        ease: 'power3.out',
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        duration: 0.3,
        ease: 'power3.out',
      });
    }
    if (!isTouch) {
      xToRef.current?.(0);
      yToRef.current?.(0);
    }
  };

  const handlePointerDown = () => {
    if (prefersReducedMotion || !elRef.current) return;
    gsap.to(elRef.current, { scale: 0.97, duration: 0.12, ease: 'power2.out' });
  };

  const handlePointerUp = () => {
    if (prefersReducedMotion || !elRef.current) return;
    gsap.to(elRef.current, { scale: 1, duration: 0.25, ease: 'power3.out' });
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-lime text-on-lime border border-transparent hover:text-on-sky-blue'
      : variant === 'outline-dark'
        ? 'bg-transparent text-on-navy border border-on-navy hover:text-navy'
        : 'bg-light-surface text-navy border border-navy hover:text-on-sky-blue hover:border-sky-blue';

  const wipeClasses =
    variant === 'outline-dark' ? 'bg-white' : 'bg-sky-blue';

  const sharedClasses = `relative overflow-hidden inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-sm font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span
        ref={wipeRef}
        aria-hidden="true"
        className={`absolute inset-0 ${wipeClasses} origin-left scale-x-0 pointer-events-none`}
      />
      {showArrow && (
        <span
          ref={arrowRef}
          aria-hidden="true"
          className="relative z-10 material-symbols-outlined text-base"
        >
          {arrowName}
        </span>
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  const pointerProps = {
    onMouseEnter: handleMouseEnter,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
  };

  if ('to' in rest && typeof rest.to === 'string') {
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        to={rest.to}
        onClick={rest.onClick}
        aria-label={ariaLabel}
        className={sharedClasses}
        {...pointerProps}
      >
        {innerContent}
      </Link>
    );
  }

  if ('href' in rest && typeof rest.href === 'string') {
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={rest.href}
        onClick={rest.onClick}
        target={rest.target}
        rel={rest.rel}
        aria-label={ariaLabel}
        className={sharedClasses}
        {...pointerProps}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={rest.type ?? 'button'}
      onClick={rest.onClick}
      disabled={rest.disabled}
      aria-label={ariaLabel}
      className={sharedClasses}
      {...pointerProps}
    >
      {innerContent}
    </button>
  );
};

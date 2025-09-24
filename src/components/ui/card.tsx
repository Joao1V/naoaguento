'use client';

import clsx from 'clsx';
import type { CSSProperties, ReactNode } from 'react';

// Interface base para props comuns
interface BaseCardProps {
   children?: ReactNode;
   className?: string;
   style?: CSSProperties;
}

// Props do Card principal
interface CardProps extends BaseCardProps {
   variant?: 'default' | 'dashed' | 'bordered' | 'shadow' | 'flush' | 'reset' | 'borderless';
   stretch?: boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
   stretchHeight?: '25' | '33' | '50' | '75' | '100';
   padding?: 'none' | 'x-none' | 'y-none';
}

// Props do CardHeader
interface CardHeaderProps extends BaseCardProps {
   center?: boolean;
   minHeightAuto?: boolean;
   stretch?: boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
}

// Props do CardTitle
interface CardTitleProps extends BaseCardProps {
   icon?: ReactNode;
   label?: string;
   description?: string;
   flexColumn?: boolean;
}

// Props do CardToolbar
interface CardToolbarProps extends BaseCardProps {}

// Props do CardBody
interface CardBodyProps extends BaseCardProps {}

// Props do CardIcon
interface CardIconProps extends BaseCardProps {}

// Props do CardFooter
interface CardFooterProps extends BaseCardProps {}

// Props do CardScroll
interface CardScrollProps extends BaseCardProps {}

// Definindo o tipo para o Card e seus subcomponentes
type CardComponent = React.FC<CardProps> & {
   Header: React.FC<CardHeaderProps>;
   Title: React.FC<CardTitleProps>;
   Icon: React.FC<CardIconProps>;
   Toolbar: React.FC<CardToolbarProps>;
   Body: React.FC<CardBodyProps>;
   Footer: React.FC<CardFooterProps>;
   Scroll: React.FC<CardScrollProps>;
};

// Componente Card principal
const CardBase: React.FC<CardProps> = ({
   children,
   className,
   variant = 'default',
   stretch,
   stretchHeight,
   padding,
   ...props
}) => {
   const cardClasses = clsx(
      'card',
      {
         'card-dashed': variant === 'dashed',
         'card-bordered': variant === 'bordered',
         'card-shadow': variant === 'shadow',
         'card-flush': variant === 'flush',
         'card-reset': variant === 'reset',
         'card-borderless': variant === 'borderless',
         'card-border-0': variant === 'borderless',
         'card-stretch': stretch === true,
         [`card-${stretch}-stretch`]: typeof stretch === 'string',
         [`card-stretch-${stretchHeight}`]: stretchHeight,
         'card-px-0': padding === 'x-none',
         'card-py-0': padding === 'y-none',
         'card-p-0': padding === 'none',
      },
      className,
   );

   return (
      <div className={cardClasses} {...props}>
         {children}
      </div>
   );
};

// Componente CardHeader
export const CardHeader: React.FC<CardHeaderProps> = ({
   children,
   className,
   center,
   minHeightAuto,
   stretch,
   ...props
}) => {
   const headerClasses = clsx(
      'card-header',
      {
         center: center,
         'min-h-auto': minHeightAuto,
         'card-header-stretch': stretch === true,
         [`card-header-${stretch}-stretch`]: typeof stretch === 'string',
      },
      className,
   );

   return (
      <div className={headerClasses} {...props}>
         {children}
      </div>
   );
};

// Componente CardTitle
export const CardTitle: React.FC<CardTitleProps> = ({
   children,
   className,
   icon,
   label,
   description,
   flexColumn,
   ...props
}) => {
   const titleClasses = clsx(
      'card-title',
      {
         'flex-column': flexColumn,
      },
      className,
   );

   return (
      <div className={titleClasses} {...props}>
         {icon && <div className="card-icon">{icon}</div>}
         {label && <div className="card-label">{label}</div>}
         {children}
         {description && <small>{description}</small>}
      </div>
   );
};

// Componente CardToolbar
export const CardToolbar: React.FC<CardToolbarProps> = ({ children, className, ...props }) => {
   const toolbarClasses = clsx('card-toolbar', className);

   return (
      <div className={toolbarClasses} {...props}>
         {children}
      </div>
   );
};

// Componente CardBody
export const CardBody: React.FC<CardBodyProps> = ({ children, className, ...props }) => {
   const bodyClasses = clsx('card-body', className);

   return (
      <div className={bodyClasses} {...props}>
         {children}
      </div>
   );
};

// Componente CardBody
export const CardIcon: React.FC<CardBodyProps> = ({ children, className, ...props }) => {
   const bodyClasses = clsx('card-icon', className);

   return (
      <div className={bodyClasses} {...props}>
         {children}
      </div>
   );
};

// Componente CardFooter
export const CardFooter: React.FC<CardFooterProps> = ({ children, className, ...props }) => {
   const footerClasses = clsx('card-footer', className);

   return (
      <div className={footerClasses} {...props}>
         {children}
      </div>
   );
};

// Componente CardScroll
export const CardScroll: React.FC<CardScrollProps> = ({ children, className, ...props }) => {
   const scrollClasses = clsx('card-scroll', className);

   return (
      <div className={scrollClasses} {...props}>
         {children}
      </div>
   );
};

// Criar o componente composto
export let Card = CardBase as CardComponent;

// Atribuir os subcomponentes
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Icon = CardIcon;
Card.Toolbar = CardToolbar;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Scroll = CardScroll;

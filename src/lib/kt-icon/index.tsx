import { FC } from 'react';

import icons, { type IconName } from './icons';

type KTIconProps = {
   name: IconName;
   type?: 'duotone' | 'solid' | 'outline';
   className?: string;
};

const KTIcon: FC<KTIconProps> = ({ className = '', type = 'duotone', name }) => {
   return (
      <i className={`ki-${type} ki-${name} ${className}`}>
         {type === 'duotone' &&
            [...Array(icons[name])].map((_e, i) => {
               return (
                  <span key={`${type}-${name}-path-${i + 1}`} className={`path${i + 1}`}></span>
               );
            })}
      </i>
   );
};

export { KTIcon };
export default KTIcon;

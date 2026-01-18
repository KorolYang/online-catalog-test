import { Icon } from '../Icon/Icon';
import s from './Rating.module.css';

type Props = {
  value: number;
  max?: number;
};

export const Rating = ({ value, max = 5 }: Props) => {
  const percentage = (value / max) * 100;

  return (
    <div className={s.root}>
      <div className={s.background}>
        {Array.from({ length: max }).map((_, i) => (
          <Icon key={i} name="star" size='xs' className={s.starEmpty} />
        ))}
      </div>

      <div
        className={s.filled}
        style={{ width: `${percentage}%` }}
      >
        {Array.from({ length: max }).map((_, i) => (
          <Icon key={i} name="star" size='xs' className={s.starFilled} />
        ))}
      </div>
    </div>
  );
};

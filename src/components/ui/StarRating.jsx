import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

/**
 * Premium star rating display
 */
export default function StarRating({ rating = 5, size = 'md' }) {
  const sizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<FaStar key={i} className={`text-gold ${sizes[size]}`} />)
    } else if (i - 0.5 <= rating) {
      stars.push(<FaStarHalfAlt key={i} className={`text-gold ${sizes[size]}`} />)
    } else {
      stars.push(<FaRegStar key={i} className={`text-gold/30 ${sizes[size]}`} />)
    }
  }

  return <div className="flex items-center gap-1">{stars}</div>
}
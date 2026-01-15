import styles from '@/src/app/components/alert.module.css'
import cn from 'classnames'

// export default function Alert({ children, type }) {
//   return (
//     <div
//       className={cn({
//         [styles.success]: type === 'success',
//         [styles.error]: type === 'error'
//       })}
//     >
//       {children}
//     </div>
//   )
// }
export default function Alert({ children, type }: { children: React.ReactNode; type: 'success' | 'error' }) {
  return (
    <div className={cn({
      [styles.success]: type === 'success',
      [styles.error]: type === 'error'
    })}>
      {children}
    </div>
  )
}


import { Link } from '@tanstack/react-router'
import { TypographyH1 } from '../../components/layout/typography'
import { TextScramble } from '../../components/ui/text-scramble'

export function StartHeader() {
  return (
    <header className="mb-7 flex items-center justify-between">
      <div>
        <Link to="/" className="inline-block">
          <TypographyH1 className="cursor-pointer">
            <TextScramble speed={0.5} scrambleOnHover="RETURN HOME">
              Harrison King
            </TextScramble>
          </TypographyH1>
        </Link>
        <TextScramble as="p" className="text-sm" speed={0.01} characters=".">
          Software Engineer &amp; Founder
        </TextScramble>
      </div>
    </header>
  )
}

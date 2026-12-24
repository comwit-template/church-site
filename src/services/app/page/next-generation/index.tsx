'use client'

import { cn } from '@/lib/utils'
import { PageTitle, Photo, container } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function NextGeneration() {
  const church = useChurch((state) => ({ info: state.info.suspend() }))
  if (!church.info.data) return null
  return (
    <>
      <PageTitle title="다음세대" />
      <ul className={cn(container, 'space-y-16 pb-24 sm:space-y-24 lg:pb-32')}>
        {church.info.data.departments.map((department, index) => (
          <li key={department.name} className="group grid items-center gap-6 md:grid-cols-12 md:gap-14">
            <Photo
              image={department.image}
              alt={`${department.name} 모습`}
              eager={index === 0}
              sizes="(max-width: 768px) 100vw, 700px"
              className="aspect-[3/2] w-full rounded-card md:col-span-7 md:group-even:order-2"
            />
            <div className="md:col-span-5">
              <h2 className="font-serif text-[1.875rem] font-bold sm:text-[2.5rem]">{department.name}</h2>
              <p className="mt-1 text-title-lg text-primary">{department.ages}</p>
              <p className="mt-4 text-title-lg font-normal text-pretty">{department.text}</p>
              <p className="mt-4 text-body text-soft-foreground">
                {department.time}
                <br />
                {department.place}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

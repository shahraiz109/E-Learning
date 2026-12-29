'use client'

import Image from "next/image"
import { useGetAllCoursesQuery } from "../../redux/features/courses/coursesApi"

export default function CoursesPage() {
  const { data, error, isError, isLoading } = useGetAllCoursesQuery({})

  return (
    <main className="mx-auto min-h-screen w-[92%] max-w-6xl py-12">
      <h1 className="font-Josefin text-4xl font-semibold text-black dark:text-white">Courses</h1>
      <p className="mt-3 max-w-2xl text-black/70 dark:text-white/70">Browse the courses available on ELearning.</p>

      {isLoading && <p className="py-12 text-center">Loading courses...</p>}
      {isError && <p className="py-12 text-center">Courses could not be loaded. Please try again later.</p>}
      {!isLoading && !isError && data?.courses?.length === 0 && (
        <p className="py-12 text-center">No courses are available yet.</p>
      )}
      {!isError && error && <p className="sr-only">{String(error)}</p>}

      {data?.courses?.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.courses.map((course: any) => (
            <article key={course._id} className="overflow-hidden rounded border border-black/10 dark:border-white/15">
              {course.thumbnail?.url && (
                <Image
                  src={course.thumbnail.url}
                  alt={course.name}
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover"
                />
              )}
              <div className="p-5">
                <h2 className="text-xl font-semibold text-black dark:text-white">{course.name}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-black/70 dark:text-white/70">{course.description}</p>
                {course.level && <p className="mt-4 text-sm">Level: {course.level}</p>}
                {course.price != null && <p className="mt-1 text-sm">Price: {course.price}</p>}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

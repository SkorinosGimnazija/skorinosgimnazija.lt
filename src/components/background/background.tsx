import React from 'react'

const paths = [
  'M133.8 -41.1C150.8 8.9 126.4 74.6 82.3 104.6C38.3 134.5 -25.5 128.7 -67.5 97.1C-109.5 65.6 -129.8 8.4 -115 -38.6C-100.1 -85.7 -50 -122.5 4.2 -123.9C58.4 -125.2 116.8 -91.1 133.8 -41.1Z',
  'M108.1 -38.5C121 4.5 99.2 55.5 63.2 79.9C27.2 104.4 -22.8 102.4 -56.6 77.8C-90.3 53.3 -107.7 6.3 -95.6 -35.7C-83.4 -77.7 -41.7 -114.7 3 -115.6C47.6 -116.6 95.3 -81.5 108.1 -38.5Z',
  'M64.9 -21.4C72.7 2.8 59.7 33.5 37.4 49.3C15 65 -16.6 65.7 -40.6 49.7C-64.6 33.7 -80.9 1.1 -72.9 -23.6C-64.8 -48.2 -32.4 -64.8 -1.9 -64.2C28.6 -63.6 57.2 -45.7 64.9 -21.4Z',
  'M74.2 -24.5C85.5 10.9 76.9 52.5 49.1 74.3C21.2 96.1 -25.8 98.2 -52.6 77.5C-79.5 56.8 -86.1 13.4 -73.9 -23.1C-61.8 -59.6 -30.9 -89 0.2 -89.1C31.4 -89.1 62.8 -59.9 74.2 -24.5Z',
]

const blobs = [
  { path: 0, left: '92%', top: '74%', size: 224, dx: '-18vw', dy: '-20vh', duration: 46, delay: 0 },
  { path: 1, left: '24%', top: '30%', size: 224, dx: '16vw', dy: '18vh', duration: 54, delay: -12 },
  { path: 2, left: '66%', top: '48%', size: 224, dx: '-14vw', dy: '22vh', duration: 38, delay: -20 },
  { path: 3, left: '5%', top: '66%', size: 224, dx: '20vw', dy: '-16vh', duration: 50, delay: -31 },
  { path: 2, left: '80%', top: '8%', size: 176, dx: '-16vw', dy: '16vh', duration: 60, delay: -7 },
  { path: 3, left: '40%', top: '94%', size: 192, dx: '15vw', dy: '-18vh', duration: 42, delay: -25 },
  { path: 0, left: '6%', top: '10%', size: 192, dx: '18vw', dy: '20vh', duration: 57, delay: -16 },
  { path: 1, left: '50%', top: '14%', size: 176, dx: '-20vw', dy: '14vh', duration: 44, delay: -35 },
  { path: 3, left: '17%', top: '47%', size: 168, dx: '13vw', dy: '-21vh', duration: 63, delay: -28 },
  { path: 0, left: '58%', top: '71%', size: 212, dx: '-19vw', dy: '-13vh', duration: 41, delay: -9 },
  { path: 2, left: '89%', top: '27%', size: 184, dx: '-21vw', dy: '17vh', duration: 56, delay: -44 },
  { path: 1, left: '33%', top: '59%', size: 160, dx: '22vw', dy: '15vh', duration: 49, delay: -18 },
  { path: 3, left: '73%', top: '86%', size: 204, dx: '-15vw', dy: '-19vh', duration: 67, delay: -37 },
]

export function Background() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {blobs.map((blob, i) => (
        <div
          key={i}
          className="background-blob"
          style={{
            left: blob.left,
            top: blob.top,
            width: blob.size,
            height: blob.size,
            animationDuration: `${blob.duration}s`,
            animationDelay: `${blob.delay}s`,
            '--blob-dx': blob.dx,
            '--blob-dy': blob.dy,
          } as React.CSSProperties}
        >
          <svg viewBox="-140 -140 280 280" className="size-full fill-yellow-300">
            <path d={paths[blob.path]} />
          </svg>
        </div>
      ))}
    </div>
  )
}
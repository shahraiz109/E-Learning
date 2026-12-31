// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//       domains: ['res.cloudinary.com','randomuser.me'],
//     }
// }

// module.exports = nextConfig


/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',

  images: {
    domains: ['res.cloudinary.com', 'randomuser.me'],
  },
};

module.exports = nextConfig;

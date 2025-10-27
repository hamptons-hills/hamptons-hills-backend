export default ({ env }) => ({
  //User permissions plugin
  'users-permissions': {
    config: {
      jwtSecret: env('JWT_SECRET'),
    },
  },

  // Cloudinary upload provider config
  upload: {
    config: {
      provider: "@strapi/provider-upload-cloudinary",
      providerOptions: {
        cloud_name: env("CLOUDINARY_NAME"),
        api_key: env("CLOUDINARY_KEY"),
        api_secret: env("CLOUDINARY_SECRET"),
      },
      actionOptions: {
        upload: {},
        delete: {},
      },
      breakpoints: {
        xlarge: 1920,
        large: 1000,
        medium: 750,
        small: 500,
        thumbnail: 64,
      },
    },
  },
});

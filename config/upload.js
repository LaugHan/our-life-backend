// ./config/upload.js

module.exports = ({ env }) => ({
    config: {
      provider: '@strapi/provider-upload-aws-s3',
      providerOptions: {
        s3Options: {
          endpoint: env('CLOUDFLARE_ENDPOINT'), // R2的服务器地址
          accessKeyId: env('CLOUDFLARE_ACCESS_KEY_ID'),
          secretAccessKey: env('CLOUDFLARE_SECRET_ACCESS_KEY'),
          region: env('CLOUDFLARE_REGION', 'auto'), // R2的区域，'auto'即可
          params: {
            ACL: env('AWS_ACL', 'public-read'), // 默认设为公开可读
            Bucket: env('CLOUDFLARE_R2_BUCKET_NAME'),
          },
        },
      },
    },
  });
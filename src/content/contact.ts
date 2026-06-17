const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const portfolioContact = {
  xiaohongshu: {
    title: "Xiaohongshu",
    handle: "ferry_producer",
    image: publicAsset("assets/contact/xiaohongshu-card.jpg"),
  },
  wechat: {
    title: "WeChat",
    handle: "Ferry",
    image: publicAsset("assets/contact/wechat-qr.jpg"),
  },
};

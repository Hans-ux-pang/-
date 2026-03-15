export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        <title>世界秘密论坛 | World Secrets Forum</title>
        <meta name="description" content="探讨未解之谜、超自然现象、阴谋论与机密档案" />
      </head>
      <body>{children}</body>
    </html>
  );
}

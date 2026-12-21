// Azpa 主题脚本 - 自动应用浅色主题
(function() {
  const lightThemeCSS = `
    .flex.h-screen.bg-azpa-bg {
      background: radial-gradient(ellipse at 20% 0%, rgba(16, 185, 129, 0.04) 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(52, 211, 153, 0.03) 0%, transparent 50%), #f8fafc !important;
    }
    .fixed.lg\\:static.inset-y-0.left-0.z-40.w-72.bg-azpa-sidebar {
      background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%) !important;
      border-right: 1px solid #e2e8f0 !important;
    }
    .fixed.top-4.left-4.z-50.p-2.rounded-lg.bg-azpa-sidebar {
      background: #ffffff !important;
      border: 1px solid #e2e8f0 !important;
    }
    .border-b.border-azpa-border.bg-azpa-sidebar\\/50 {
      background: rgba(255, 255, 255, 0.8) !important;
      border-bottom: 1px solid #e2e8f0 !important;
    }
    .bg-azpa-card {
      background: #ffffff !important;
      border-color: #e2e8f0 !important;
    }
    .bg-azpa-accent\\/20,
    .bg-azpa-accent\\/15 {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(52, 211, 153, 0.08) 100%) !important;
      border: 1px solid rgba(16, 185, 129, 0.25) !important;
    }
    div[class*='bg-azpa-card'][class*='rounded-2xl'] {
      background: #ffffff !important;
      border: 1px solid #e2e8f0 !important;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
    }
    .border-azpa-border,
    [class*='border-azpa-border'] {
      border-color: #e2e8f0 !important;
    }
    .text-azpa-text,
    [class*='text-azpa-text'] {
      color: #1e293b !important;
    }
    .text-azpa-textSecondary,
    [class*='text-azpa-textSecondary'] {
      color: #64748b !important;
    }
    .bg-azpa-card.border.border-azpa-border.rounded-xl {
      background: #ffffff !important;
      border: 1px solid #e2e8f0 !important;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08) !important;
    }
    .border-t.border-azpa-border.bg-azpa-sidebar\\/80 {
      background: linear-gradient(180deg, rgba(248, 250, 252, 0.9) 0%, rgba(241, 245, 249, 0.95) 100%) !important;
    }
    .group.flex.items-center.gap-3.px-3.py-2\\.5.rounded-lg.cursor-pointer.transition-all:hover {
      background: rgba(16, 185, 129, 0.06) !important;
      border: 1px solid rgba(16, 185, 129, 0.12) !important;
    }
    .group.flex.items-center.gap-3.px-3.py-2\\.5.rounded-lg.cursor-pointer.transition-all.bg-azpa-card {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(52, 211, 153, 0.06) 100%) !important;
      border: 1px solid rgba(16, 185, 129, 0.15) !important;
    }
    input[type='text'],
    input[placeholder*='搜索'] {
      background: #f1f5f9 !important;
      border: 1px solid #e2e8f0 !important;
      color: #1e293b !important;
    }
    input[type='text']:focus,
    input[placeholder*='搜索']:focus {
      border-color: rgba(16, 185, 129, 0.4) !important;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
    }
    input::placeholder {
      color: #94a3b8 !important;
    }
    textarea {
      background: transparent !important;
      color: #1e293b !important;
    }
    textarea::placeholder {
      color: #94a3b8 !important;
    }
    .bg-azpa-accent {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3) !important;
    }
    .markdown-body pre,
    .markdown-body code {
      background: #f1f5f9 !important;
      border-color: #e2e8f0 !important;
      color: #1e293b !important;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(100, 116, 139, 0.25) !important;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(100, 116, 139, 0.4) !important;
    }
    .flex.items-center.justify-center.w-8.h-8.rounded-full {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
      color: #ffffff !important;
      box-shadow: 0 2px 6px rgba(16, 185, 129, 0.3) !important;
    }
    .border-azpa-accent\\/30 {
      border-color: rgba(16, 185, 129, 0.3) !important;
    }
    a, a:hover { color: #10b981; }
    body {
      background-color: #f8fafc !important;
    }
    button {
      color: #1e293b;
    }
    .p-3.border-t.border-azpa-border {
      background: rgba(255, 255, 255, 0.6) !important;
    }
    .w-10.h-10.rounded-xl,
    div[style*='58a6ff'],
    div[style*='3b82f6'],
    div[style*='59, 130, 246'],
    div[style*='88, 166, 255'] {
      background: linear-gradient(135deg, #34d399 0%, #10b981 100%) !important;
    }
    .bg-azpa-accent\\/10,
    .bg-azpa-accent\\/20,
    [class*='bg-azpa-accent\\/'] {
      background: rgba(16, 185, 129, 0.1) !important;
      color: #059669 !important;
    }
    .text-azpa-accent,
    [class*='text-azpa-accent'] {
      color: #059669 !important;
    }
    .border-azpa-accent\\/30,
    [class*='border-azpa-accent'] {
      border-color: rgba(16, 185, 129, 0.3) !important;
    }
    .bg-azpa-accent\\/15.text-azpa-text.rounded-2xl,
    div[class*='bg-azpa-accent'][class*='rounded-2xl'] {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(52, 211, 153, 0.08) 100%) !important;
      border: 1px solid rgba(16, 185, 129, 0.25) !important;
    }
  `;

  // 初始化为浅色主题（用户偏好浅色界面）
  const savedTheme = localStorage.getItem('azpa-light-theme');
  if (savedTheme !== 'false') {
    // 默认启用浅色主题；仅当用户明确选择深色时不启用
    if (savedTheme !== 'true') {
      localStorage.setItem('azpa-light-theme', 'true');
    }
    const style = document.createElement('style');
    style.id = 'azpa-light-theme';
    style.textContent = lightThemeCSS;
    document.head.appendChild(style);
  }

  // 暴露切换函数
  window.toggleAzpaTheme = function() {
    if (localStorage.getItem('azpa-light-theme') === 'true') {
      // 切换到深色
      localStorage.setItem('azpa-light-theme', 'false');
      const style = document.getElementById('azpa-light-theme');
      if (style) style.remove();
      return 'dark';
    } else {
      // 切换到浅色
      localStorage.setItem('azpa-light-theme', 'true');
      const style = document.createElement('style');
      style.id = 'azpa-light-theme';
      style.textContent = lightThemeCSS;
      document.head.appendChild(style);
      return 'light';
    }
  };

  window.getAzpaTheme = function() {
    return localStorage.getItem('azpa-light-theme') === 'true' ? 'light' : 'dark';
  };
})();

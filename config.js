/* 留言墙后端配置（Supabase）
   - 两个值都留空：留言只保存在这台设备的浏览器里（和之前一样）
   - 填上以后：朋友的留言会发到 Supabase，审核通过（approved = true）才会出现在墙上
   - 只能填 anon / public key，绝对不要填 service_role key */
window.KAKA_CONFIG = {
  supabaseUrl: 'https://thmqusamulxiuqzzgzam.supabase.co',        // 例如 https://xxxxxxxx.supabase.co
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRobXF1c2FtdWx4aXVxenpnemFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1ODI0MzIsImV4cCI6MjExMDE1ODQzMn0.XIrI7lOoagbIB-XmQIRmFzGjqr-HRRmDN36_M3XmAv0',    // Project Settings → API → anon public
};

export const timeAgo = (timestamp) => {
  const now = Date.now();
  const diff = Math.floor((now - new Date(timestamp))/1000);

  if(diff < 60) return `${diff}s ago`;
  if(diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if(diff < 86400) return `${Math.floor(diff / 3600)}hr ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};
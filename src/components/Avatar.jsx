const Avatar = ({ name, size = 32 }) => {
  const initials = name
    ? name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: '#e6fffb',
      color: '#0f766e',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      border: '1px solid #99f6e4'
    }}>
      {initials}
    </div>
  );
};

export default Avatar;




const Box = ({ children, className = "", ...props }) => {
  return (
    <div className={`box rounded-md ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Box;

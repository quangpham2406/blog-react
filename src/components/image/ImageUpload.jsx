import PropTypes from "prop-types";
import { forwardRef } from "react";
const ImageUpload = forwardRef(function ImageUpload(props, ref) {
  const {
    name,
    className = "",
    progress = 0,
    image = "",
    handleDeleteImage = () => {},
    ...rest
  } = props;
  return (
    <label
      htmlFor={name}
      className={`cursor-pointer flex items-center justify-center bg-grayLight border-[0.15rem] border-[#ccc] w-full min-h-[200px] rounded-2xl ${className} relative overflow-hidden group `}
    >
      {!image ? (
        <input
          type="file"
          name={name}
          id={name}
          className="hidden"
          onChange={() => {}}
          ref={ref}
          {...rest}
        />
      ) : (
        ""
      )}
      {progress !== 0 && !image && (
        <div className=" absolute border-[6px] rounded-full loading size-[7rem] z-30 border-primaryColor border-t-transparent animate-spin"></div>
      )}
      {!image && progress === 0 && (
        <div className="flex flex-col items-center text-center pointer-events-none">
          <img
            src="/img-upload.png"
            alt="upload-img"
            className="max-w-[80px] mb-8"
          />
          <p className="font-semibold">Choose photo</p>
        </div>
      )}
      {image && (
        <>
          <img
            src={image}
            alt="upload-img"
            className="object-cover size-full"
          />
          <button
            type="button"
            className="absolute flex items-center justify-center bg-white rounded-full cursor-pointer size-[6.4rem] z-[9999] text-red-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible "
            onClick={handleDeleteImage}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="size-10"
            >
              <path
                fillRule="evenodd"
                d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <div className="absolute top-0 left-0 z-0 bg-gray-300 opacity-0 size-full inset-full group-hover:opacity-30"></div>
        </>
      )}

      {!image && (
        <div
          className="absolute bottom-0 left-0 w-0 h-[0.4rem] transition-all z-30 bg-primaryColor image-upload-progress"
          style={{
            width: `${Math.ceil(progress)}%`,
          }}
        ></div>
      )}
    </label>
  );
});
ImageUpload.propTypes = {
  name: PropTypes.string,
  className: PropTypes.string,
  progress: PropTypes.number,
  image: PropTypes.string,
  handleDeleteImage: PropTypes.func,
  // ref: PropTypes.object,
};
export default ImageUpload;

import { memo } from "react";
import { MdMarkEmailUnread } from "react-icons/md";
import { FaSquarePhone } from "react-icons/fa6";
import { IoLocation } from "react-icons/io5";

const Page4 = () => {
  function FormHendling() {}
  return (
    <div className="contactmain  p-5  min-h-screen  items-center flex flex-col text-white  font-grotesk w-full">
      <h2 className="text-3xl">get-in-Touch</h2>
      <div className="contact items-center justify-center flex  gap-3 w-full mt-9 flex-wrap">
        <div className="together w-100  ">
          <p className="text-3xl font-bold mb-7">Let's work together!</p>
          <p className="mb-7">
            i am alwys open to discussing new opportunities, collaborations or
            just having a chat.
          </p>
          <div className="contact">
            <div className="email flex gap-3 items-center">
                <div className="ico p-2 bg-green-700/30 rounded-2xl mb-3"><MdMarkEmailUnread  className="text-2xl"/></div>
              <p>Email</p>
              <p>satyambgs75@gmail.com</p>
            </div>
            <div className="phone flex gap-3 items-center">
                 <div className="ico p-2 bg-green-700/30 rounded-2xl mb-3 "><FaSquarePhone className="text-2xl" /></div>
              
              <p>Phone</p>
              <p>7544982819</p>
            </div>
            <div className="location flex gap-3 items-center">
              
              <div className="ico p-2 bg-green-700/30 rounded-2xl mb-3"><IoLocation  className="text-2xl"/></div>
              <p>Location</p>
              <p>Brgusarai, Bihar, india</p>
            </div>
          </div>
        </div>
        <div className="textaria w-150 p-4 rounded-2xl">
          <form
            action=""
            onSubmit={FormHendling}
            className="flex flex-col gap-3"
          >
            <input type="text" placeholder="Your Name" />
            <input type="text" placeholder="Subject" />
            <input type="text" placeholder="Your Email" />
            <textarea
              name="Your Messege"
              id="textari"
              placeholder="Your Messege"
              className="h-30 rounded-2xl p-4 text-white outline-none bg-green-700/30"
            ></textarea>
            <button type="submit" className="px-6 py-3 bg-green-600 rounded-2xl">
              Send Messege
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default memo(Page4);


import NavBar from "./NavBar";

const Setting = () => {
  return (
    <div className="bg-gray-50 ">
      <NavBar />

      {/* Heading */}
      <div className="text-center py-16">
        <h1 className="text-5xl font-bold mb-4">
          Settings
        </h1>

        <p className="text-gray-600">
          Manage your account preferences.
        </p>
      </div>

      {/* Settings Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">

        {/* Profile */}
        <div className="flex justify-between items-center py-5 border-b">
          <div>
            <h3 className="font-semibold text-lg">Profile Information</h3>
            <p className="text-gray-500 text-sm">
              Update your personal details.
            </p>
          </div>

          <button className="bg-orange-500 text-white px-4 py-2 rounded-md">
            Edit
          </button>
        </div>

        {/* Language */}
        <div className="flex justify-between items-center py-5 border-b">
          <div>
            <h3 className="font-semibold text-lg">Language</h3>
            <p className="text-gray-500 text-sm">
              Choose your preferred language.
            </p>
          </div>

          <select className="border p-2 rounded-md">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="flex justify-between items-center py-5 border-b">
          <div>
            <h3 className="font-semibold text-lg">Notifications</h3>
            <p className="text-gray-500 text-sm">
              Receive order and offer updates.
            </p>
          </div>

          <input type="checkbox" />
        </div>

        {/* Address */}
        <div className="flex justify-between items-center py-5 border-b">
          <div>
            <h3 className="font-semibold text-lg">Saved Addresses</h3>
            <p className="text-gray-500 text-sm">
              Manage delivery locations.
            </p>
          </div>

          <button className="border px-4 py-2 rounded-md">
            Manage
          </button>
        </div>

        {/* Payment */}
        <div className="flex justify-between items-center py-5 border-b">
          <div>
            <h3 className="font-semibold text-lg">Payment Methods</h3>
            <p className="text-gray-500 text-sm">
              Manage cards and payment options.
            </p>
          </div>

          <button className="border px-4 py-2 rounded-md">
            View
          </button>
        </div>

        {/* Privacy */}
        <div className="flex justify-between items-center py-5">
          <div>
            <h3 className="font-semibold text-lg">Privacy Settings</h3>
            <p className="text-gray-500 text-sm">
              Control your account privacy.
            </p>
          </div>

          <button className="border px-4 py-2 rounded-md">
            Open
          </button>
        </div>

      </div>
    </div>
  );
};

export default Setting;
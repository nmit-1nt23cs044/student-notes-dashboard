import { useState } from "react";

function App() {

  // =========================
  // USERS
  // =========================
  const [users, setUsers] = useState([]);

  // =========================
  // AUTH
  // =========================
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  // =========================
  // FORM
  // =========================
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // =========================
  // CURRENT USER
  // =========================
  const [currentUser, setCurrentUser] = useState(null);

  // =========================
  // PAGE
  // =========================
  const [activePage, setActivePage] = useState("home");

  // =========================
  // DARK MODE
  // =========================
  const [darkMode, setDarkMode] = useState(true);

  // =========================
  // PROFILE IMAGE
  // =========================
  const [profileImage, setProfileImage] = useState(null);

  // =========================
  // LOGOUT MODAL
  // =========================
  const [showLogoutConfirm, setShowLogoutConfirm] =
    useState(false);

  // =========================
  // SUBJECTS
  // =========================
  const [subjects, setSubjects] = useState([
    {
      name: "Mathematics",
      chapters: [
        {
          title: "Algebra",
          notes: "",
        },
      ],
    },

    {
      name: "Physics",
      chapters: [
        {
          title: "Motion",
          notes: "",
        },
      ],
    },

    {
      name: "Chemistry",
      chapters: [
        {
          title: "Organic",
          notes: "",
        },
      ],
    },
  ]);

  // =========================
  // SUBJECT STATES
  // =========================
  const [newSubject, setNewSubject] = useState("");
  const [selectedSubject, setSelectedSubject] =
    useState(null);

  // =========================
  // CHAPTER STATES
  // =========================
  const [newChapter, setNewChapter] = useState("");
  const [selectedChapter, setSelectedChapter] =
    useState(null);

  // =========================
  // NOTES
  // =========================
  const [notesText, setNotesText] = useState("");

  // =========================
  // AI GENERATED NOTES
  // =========================
  const [aiGeneratedContent, setAiGeneratedContent] =
    useState("");

  // =========================
  // SIGNUP
  // =========================
  const handleSignup = () => {

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const userExists = users.find(
      (user) => user.email === email
    );

    if (userExists) {
      alert("User already exists");
      return;
    }

    const newUser = {
      name,
      email,
      password,
    };

    setUsers([...users, newUser]);

    alert("Account Created Successfully");

    setName("");
    setEmail("");
    setPassword("");

    setIsSignup(false);
  };

  // =========================
  // LOGIN
  // =========================
  const handleLogin = () => {

    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (foundUser) {

      setCurrentUser(foundUser);

      setIsLoggedIn(true);

      setEmail("");
      setPassword("");

    } else {

      alert("Invalid Email or Password");
    }
  };

  // =========================
  // GOOGLE LOGIN
  // =========================
  const handleGoogleLogin = () => {

    const googleUser = {
      name: "Google User",
      email: "google@gmail.com",
    };

    setCurrentUser(googleUser);

    setIsLoggedIn(true);
  };

  // =========================
  // LOGOUT
  // =========================
  const confirmLogout = () => {

    setIsLoggedIn(false);

    setCurrentUser(null);

    setShowLogoutConfirm(false);
  };

  // =========================
  // PROFILE IMAGE
  // =========================
  const handleProfileImage = (e) => {

    const file = e.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  // =========================
  // ADD SUBJECT
  // =========================
  const addSubject = () => {

    if (newSubject === "") return;

    const newData = {
      name: newSubject,
      chapters: [],
    };

    setSubjects([...subjects, newData]);

    setNewSubject("");
  };

  // =========================
  // DELETE SUBJECT
  // =========================
  const deleteSubject = (subjectName) => {

    const updated = subjects.filter(
      (subject) => subject.name !== subjectName
    );

    setSubjects(updated);
  };

  // =========================
  // ADD CHAPTER
  // =========================
  const addChapter = () => {

    if (newChapter === "") return;

    const updatedSubjects = subjects.map((subject) => {

      if (subject.name === selectedSubject.name) {

        return {
          ...subject,
          chapters: [
            ...subject.chapters,
            {
              title: newChapter,
              notes: "",
            },
          ],
        };
      }

      return subject;
    });

    setSubjects(updatedSubjects);

    const updatedSelected = updatedSubjects.find(
      (s) => s.name === selectedSubject.name
    );

    setSelectedSubject(updatedSelected);

    setNewChapter("");
  };

  // =========================
  // SAVE NOTES
  // =========================
  const saveNotes = () => {

    const updatedSubjects = subjects.map((subject) => {

      if (subject.name === selectedSubject.name) {

        return {
          ...subject,
          chapters: subject.chapters.map((chapter) => {

            if (
              chapter.title === selectedChapter.title
            ) {

              return {
                ...chapter,
                notes: notesText,
              };
            }

            return chapter;
          }),
        };
      }

      return subject;
    });

    setSubjects(updatedSubjects);

    alert("Notes Saved Successfully");
  };

  // =========================
  // AI NOTES GENERATOR
  // =========================
  const generateAINotes = (subjectName, chapterTitle) => {

    const concepts = {

      Mathematics: {

        Algebra:
          "Algebra uses variables, equations and formulas to solve mathematical problems. Important concepts include linear equations, quadratic equations and factorization.",

        Calculus:
          "Calculus studies differentiation and integration. It helps understand change, motion and optimization.",

        Trigonometry:
          "Trigonometry deals with angles, triangles, sine, cosine and tangent functions.",
      },

      Physics: {

        Motion:
          "Motion explains movement using speed, velocity and acceleration. Newton’s laws are important concepts.",

        Electricity:
          "Electricity includes voltage, current, resistance and electric circuits.",

        Force:
          "Force changes the motion of an object. Types include frictional and gravitational force.",
      },

      Chemistry: {

        Organic:
          "Organic chemistry studies carbon compounds and hydrocarbons.",

        Bonding:
          "Chemical bonding explains ionic and covalent bond formation.",

        PeriodicTable:
          "Periodic table organizes all chemical elements based on atomic number.",
      },
    };

    let generatedText =
      "AI Notes not available for this chapter.";

    if (
      concepts[subjectName] &&
      concepts[subjectName][chapterTitle]
    ) {

      generatedText = `
📘 Subject: ${subjectName}

📖 Chapter: ${chapterTitle}

🤖 AI Generated Notes:

${concepts[subjectName][chapterTitle]}

Key Points:
• Important for semester exams
• Easy explanation
• Quick revision
• Useful for assignments
• Smart AI summary
`;
    }

    setAiGeneratedContent(generatedText);
  };

  // =========================
  // LOGIN PAGE
  // =========================
  if (!isLoggedIn) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-6">

        <div className="bg-slate-800 p-10 rounded-3xl shadow-2xl w-full max-w-md">

          <h1 className="text-4xl font-bold text-center mb-3">
            🎓 Student Portal
          </h1>

          <p className="text-gray-400 text-center mb-8">
            AI Learning Dashboard
          </p>

          {isSignup && (

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 rounded-xl bg-slate-700 mb-4 outline-none"
            />

          )}

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-700 mb-4 outline-none"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-700 mb-6 outline-none"
          />

          {!isSignup ? (

            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold text-lg mb-4"
            >
              Login
            </button>

          ) : (

            <button
              onClick={handleSignup}
              className="w-full bg-green-600 hover:bg-green-700 p-4 rounded-xl font-bold text-lg mb-4"
            >
              Create Account
            </button>

          )}

          <button
            onClick={handleGoogleLogin}
            className="w-full bg-white text-black p-4 rounded-xl font-bold mb-4"
          >
            Continue with Google
          </button>

          <p
            onClick={() => setIsSignup(!isSignup)}
            className="text-center text-blue-400 cursor-pointer"
          >
            {isSignup
              ? "Already have account? Login"
              : "Create new account"}
          </p>

        </div>

      </div>
    );
  }

  // =========================
  // MAIN APP
  // =========================
  return (

    <div
      className={`flex min-h-screen ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >

      {/* SIDEBAR */}
      <div className="w-72 p-6 bg-slate-800">

        <div className="flex flex-col items-center mb-10">

          {profileImage ? (

            <img
              src={profileImage}
              alt="profile"
              className="w-28 h-28 rounded-full object-cover mb-4"
            />

          ) : (

            <div className="w-28 h-28 rounded-full bg-slate-600 flex items-center justify-center text-4xl mb-4">
              👤
            </div>

          )}

          <h2 className="text-2xl font-bold">
            {currentUser?.name}
          </h2>

          <p className="text-gray-400">
            {currentUser?.email}
          </p>

        </div>

        <ul className="space-y-6 text-lg">

          <li
            onClick={() => setActivePage("home")}
            className="cursor-pointer hover:text-blue-400"
          >
            🏠 Home
          </li>

          <li
            onClick={() => setActivePage("subjects")}
            className="cursor-pointer hover:text-blue-400"
          >
            📘 Subjects
          </li>

          <li
            onClick={() => setActivePage("profile")}
            className="cursor-pointer hover:text-blue-400"
          >
            👤 Profile
          </li>

          <li
            onClick={() => setShowLogoutConfirm(true)}
            className="cursor-pointer hover:text-red-400"
          >
            🚪 Logout
          </li>

        </ul>

      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">

        {/* NAVBAR */}
        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold">
            Welcome, {currentUser?.name} 👋
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-blue-600 px-5 py-3 rounded-xl"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

        </div>

        {/* HOME */}
        {activePage === "home" && (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-blue-600 p-8 rounded-3xl">
              <h2 className="text-3xl font-bold mb-3">
                📘 Subjects
              </h2>

              <p>Manage your subjects and chapters.</p>
            </div>

            <div className="bg-purple-600 p-8 rounded-3xl">
              <h2 className="text-3xl font-bold mb-3">
                🤖 AI Notes
              </h2>

              <p>Generate smart AI notes instantly.</p>
            </div>

            <div className="bg-green-600 p-8 rounded-3xl">
              <h2 className="text-3xl font-bold mb-3">
                📝 Personal Notes
              </h2>

              <p>Write your own study notes.</p>
            </div>

          </div>

        )}

        {/* SUBJECTS */}
        {activePage === "subjects" && (

          <div>

            <h1 className="text-4xl font-bold mb-8">
              📘 Subjects
            </h1>

            {/* ADD SUBJECT */}
            <div className="flex gap-4 mb-8">

              <input
                type="text"
                placeholder="Add Subject"
                value={newSubject}
                onChange={(e) =>
                  setNewSubject(e.target.value)
                }
                className="p-4 rounded-xl bg-slate-700 outline-none"
              />

              <button
                onClick={addSubject}
                className="bg-blue-600 px-6 rounded-xl"
              >
                Add
              </button>

            </div>

            {!selectedSubject ? (

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {subjects.map((subject) => (

                  <div
                    key={subject.name}
                    className="bg-slate-800 p-8 rounded-3xl"
                  >

                    <h2 className="text-3xl font-bold mb-6">
                      {subject.name}
                    </h2>

                    <div className="flex gap-3">

                      <button
                        onClick={() =>
                          setSelectedSubject(subject)
                        }
                        className="bg-purple-600 px-4 py-2 rounded-lg"
                      >
                        Open
                      </button>

                      <button
                        onClick={() =>
                          deleteSubject(subject.name)
                        }
                        className="bg-red-600 px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div>

                <button
                  onClick={() => {
                    setSelectedSubject(null);
                    setSelectedChapter(null);
                    setAiGeneratedContent("");
                  }}
                  className="bg-blue-600 px-5 py-3 rounded-xl mb-8"
                >
                  ← Back
                </button>

                <h1 className="text-4xl font-bold mb-8">
                  {selectedSubject.name}
                </h1>

                {/* ADD CHAPTER */}
                <div className="flex gap-4 mb-8">

                  <input
                    type="text"
                    placeholder="Add Chapter"
                    value={newChapter}
                    onChange={(e) =>
                      setNewChapter(e.target.value)
                    }
                    className="p-4 rounded-xl bg-slate-700 outline-none"
                  />

                  <button
                    onClick={addChapter}
                    className="bg-green-600 px-6 rounded-xl"
                  >
                    Add Chapter
                  </button>

                </div>

                {/* CHAPTERS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                  {selectedSubject.chapters.map(
                    (chapter) => (

                      <div
                        key={chapter.title}
                        className="bg-slate-800 p-8 rounded-3xl"
                      >

                        <h2 className="text-2xl font-bold mb-4">
                          {chapter.title}
                        </h2>

                        <button
                          onClick={() => {

                            setSelectedChapter(chapter);

                            setNotesText(chapter.notes);
                          }}
                          className="bg-purple-600 px-5 py-3 rounded-xl mr-3"
                        >
                          Open Notes
                        </button>

                        <button
                          onClick={() =>
                            generateAINotes(
                              selectedSubject.name,
                              chapter.title
                            )
                          }
                          className="bg-green-600 px-5 py-3 rounded-xl mt-4"
                        >
                          ✨ AI Notes
                        </button>

                      </div>

                    )
                  )}

                </div>

                {/* WRITE NOTES */}
                {selectedChapter && (

                  <div className="bg-slate-800 p-8 rounded-3xl mt-10">

                    <h1 className="text-3xl font-bold mb-6">
                      📝 {selectedChapter.title} Notes
                    </h1>

                    <textarea
                      rows="10"
                      placeholder="Write your own notes here..."
                      value={notesText}
                      onChange={(e) =>
                        setNotesText(e.target.value)
                      }
                      className="w-full p-5 rounded-2xl bg-slate-700 outline-none text-lg"
                    />

                    <button
                      onClick={saveNotes}
                      className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl mt-6"
                    >
                      Save Notes
                    </button>

                  </div>

                )}

                {/* AI GENERATED NOTES */}
                {aiGeneratedContent && (

                  <div className="bg-slate-800 p-8 rounded-3xl mt-10 whitespace-pre-line">

                    <h1 className="text-3xl font-bold mb-6">
                      🤖 AI Generated Notes
                    </h1>

                    <p className="text-lg leading-8">
                      {aiGeneratedContent}
                    </p>

                  </div>

                )}

              </div>

            )}

          </div>

        )}

        {/* PROFILE */}
        {activePage === "profile" && (

          <div className="bg-slate-800 p-10 rounded-3xl">

            <h1 className="text-4xl font-bold mb-8">
              👤 Student Profile
            </h1>

            <div className="flex flex-col items-center">

              {profileImage ? (

                <img
                  src={profileImage}
                  alt="profile"
                  className="w-40 h-40 rounded-full object-cover mb-6"
                />

              ) : (

                <div className="w-40 h-40 rounded-full bg-slate-600 flex items-center justify-center text-6xl mb-6">
                  👤
                </div>

              )}

              <input
                type="file"
                onChange={handleProfileImage}
                className="mb-6"
              />

              <h2 className="text-3xl font-bold">
                {currentUser?.name}
              </h2>

              <p className="text-gray-400">
                {currentUser?.email}
              </p>

            </div>

          </div>

        )}

      </div>

      {/* LOGOUT MODAL */}
      {showLogoutConfirm && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">

          <div className="bg-slate-800 p-10 rounded-3xl w-96">

            <h1 className="text-3xl font-bold mb-6 text-center">
              Confirm Logout
            </h1>

            <div className="flex gap-4">

              <button
                onClick={confirmLogout}
                className="flex-1 bg-red-600 p-3 rounded-xl"
              >
                Logout
              </button>

              <button
                onClick={() =>
                  setShowLogoutConfirm(false)
                }
                className="flex-1 bg-gray-600 p-3 rounded-xl"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
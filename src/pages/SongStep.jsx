import { useDispatch, useSelector } from "react-redux";
import { Field, FieldArray, Form, Formik } from "formik";
import { updateSongs } from "../features/onboarding/onboardingSlice";

function SongStep() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.onboarding);

  const initialValues = {
    songs: userData.favoriteSongs.length ? userData.favoriteSongs : [""],
  };

  return (
    <div className="card">
      <h2>Step 2 • Favorite Songs</h2>
      <Formik
        initialValues={initialValues}
        enableReinitialize
        onSubmit={(values) => {
          dispatch(updateSongs(values.songs.filter(Boolean)));
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="stack">
            <FieldArray name="songs">
              {({ push, remove }) => (
                <div className="stack">
                  {values.songs.map((song, index) => (
                    <div key={index} className="row">
                      <Field
                        name={`songs.${index}`}
                        placeholder="Song title"
                        onChange={(event) => {
                          const nextSongs = [...values.songs];
                          nextSongs[index] = event.target.value;
                          setFieldValue("songs", nextSongs);
                          dispatch(updateSongs(nextSongs.filter(Boolean)));
                        }}
                      />
                      <button
                        type="button"
                        className="ghost"
                        onClick={() => remove(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => push("")}
                  >
                    Add another song
                  </button>
                </div>
              )}
            </FieldArray>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default SongStep;

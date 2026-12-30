# The Rainbow of My 2026

*A second beginning, a little wish, and hopefully more of you.*

A mobile-first New Year story from Ong to Rung. One Streamlit v2 component presents a continuous illustrated story. The reader controls the pace, music and letter. The wish has one navigation button. It simply advances to the celebration.

## Review locally

Unzip the project. Open a terminal **inside the folder containing app.py** so Streamlit loads the included configuration. Use Python 3.13, the tested minor version.

```sh
python -m venv .venv
```

Activate the environment with the command for your terminal.

| Terminal | Command |
| --- | --- |
| Windows PowerShell | `.\.venv\Scripts\Activate.ps1` |
| Windows Command Prompt | `.venv\Scripts\activate.bat` |
| macOS or Linux bash/zsh | `source .venv/bin/activate` |

```sh
python -m pip install -r requirements.txt
python -m streamlit run app.py --server.address 127.0.0.1
```

Open http://127.0.0.1:8501 in your browser. Use Ctrl+C to stop. Windows users can also run both commands with `.venv\Scripts\python.exe` in place of `python` to skip activation.

1. Start with the music off. Tap the note if you want the piano. Scroll or use the arrows to read each chapter.
2. Check the graduation captions, rainbow reveal, two café drinks and open book. Chapter 08 opens with **เปิดจดหมายจากพี่อ๋อง**. Read the full letter and signature. You can also scroll past the envelope.
3. Review **A Little Wish for 2027**. Tap **ไปสู่บทต่อไป** to see the celebration and countdown or greeting. Replay returns to the opening and closes the envelope.
4. Adjust the letter or other copy with the [editing guide](CONTENT.md). Save, restart Streamlit and refresh to review the changes. See [test results and limitations](TESTING.md).

## Publish only when Ong is ready

Anyone with access to the public URL may be able to view the entire website, including the letter. The application does not intentionally collect recipient responses or behavioral analytics. The hosting provider may maintain its own operational or access logs. Streamlit's usage reporting is disabled in the project configuration. The app uses temporary in-page state and locally hosted assets.

1. Create a private repository at [GitHub](https://github.com/new) or use an appropriate existing repository. Keep the source private while reviewing. For a new empty repository, run these commands from the extracted project root, replacing OWNER and REPO with your values.

   ```sh
   git init -b main
   git add app.py requirements.txt .streamlit/config.toml .gitignore frontend static tests README.md CONTENT.md TESTING.md
   git status
   git commit -m "Add The Rainbow of My 2026"
   git remote add origin https://github.com/OWNER/REPO.git
   git push -u origin main
   ```

2. Verify the files on GitHub, including the hidden `.streamlit/config.toml` and all of `static/`. Keep the application at the repository root. For an existing repository use its normal upload and review process.
3. Sign in to [Community Cloud](https://share.streamlit.io) with access to the repository. Choose **Create app** → **Yup, I have an app**. Select the repository, branch and **app.py**. Choose a subdomain if desired.
4. In **Advanced settings**, select Python **3.13**. Leave Secrets empty, save, and choose **Deploy**. Check that the title, fonts, images and music load. [Official deployment guide](https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/deploy)
5. Check the app's sharing settings. A restricted app may require viewers to sign in. For a public link that opens without a login, enable public access only after deciding that anyone with the URL may read the gift.
6. Open the deployed HTTPS link on a phone in a signed-out browser and in the messaging app you intend to use. Walk through the story again. When satisfied, send the final Streamlit link directly to Rung.

## How it works

Python renders escaped story text into trusted local templates. JavaScript runs in the browser without sending interaction callbacks to Python. Streamlit serves the fonts, illustrations and optional audio under `app/static/`. The initial page needs JavaScript and the Streamlit connection. A refresh or session restart can reset progress.

[Components v2](https://docs.streamlit.io/develop/api-reference/custom-components/st.components.v2.component) · [Static file serving](https://docs.streamlit.io/develop/concepts/configuration/serving-static-files) · [Streamlit settings](https://docs.streamlit.io/develop/api-reference/configuration/config.toml)

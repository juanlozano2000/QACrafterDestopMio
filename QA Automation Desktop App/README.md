
  # QA Automation Desktop App

  This is a code bundle for QA Automation Desktop App. The original project is available at https://www.figma.com/design/KPPIvxyXJVkZebJ2I3tgJa/QA-Automation-Desktop-App.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  To use the BrowserStack-backed Test Sets screen, also run the local proxy in another terminal:

  `py backend/server.py`

  The proxy reads `backend/.env` and forwards requests to BrowserStack without exposing the credentials in the browser.
  
// Where the hub's star ratings and comments go: Saad's Google Form.
// Until a link is pasted below, the hub says ratings aren't switched on and sends nothing.
//
// To switch them on (once):
//  1. In Google Forms, open the form (four short-answer questions: Game, Stars, Comment, Name, none required).
//  2. Press the three dots at the top, then "Get pre-filled link".
//  3. Type anything into all four answers, press "Get link", then "Copy link".
//  4. Paste the long link between the quotes below (it starts with https://docs.google.com/forms/).
//
// The four answers in the link are read in order: Game, Stars, Comment, Name.
// If the questions are in another order, fill in "entries" instead, for example game: 'entry.123456'.
window.CHOCO_RATING = {
  link: '',
  entries: { game: '', stars: '', comment: '', name: '' }
};

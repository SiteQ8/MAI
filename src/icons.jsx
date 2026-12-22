// Line icons on a 24 grid, drawn for this app.
const P = {
  bottled: 'M10 3h4v3l1.8 2.6V20a1 1 0 0 1-1 1H9.2a1 1 0 0 1-1-1V8.6L10 6ZM8.2 12h7.6M8.2 16h7.6',
  gallon: 'M10 3h4v3c2.2.5 3.5 2 3.5 4.2V19a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-8.8C6.5 8 7.8 6.5 10 6ZM6.5 12h11M6.5 16h11',
  filter: 'M6 3h12v4H6ZM8 7v10a4 4 0 0 0 8 0V7M12 11v6',
  dispenser: 'M6.5 9h11v12h-11ZM9 9V6.5A2.5 2.5 0 0 1 11.5 4h1A2.5 2.5 0 0 1 15 6.5V9M10 13v2M14 13v2M6.5 18h11',
  subscription: 'M4.5 6h15v14h-15ZM4.5 10.5h15M8.5 3.5V8M15.5 3.5V8M8.5 15l2.2 2.2L15.5 13',
  accessories: 'M4 5h16M4 13h16M6 5v16M18 5v16M9 13a3 3 0 0 1 6 0',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20',
  cart: 'M3 4h2.6l2.2 11h9.7l2-8H6.3M9 20h.01M16.5 20h.01',
  back: 'M9 5l7 7-7 7',
  star: 'm12 4 2.4 5 5.4.7-4 3.8 1 5.5-4.8-2.7L7.2 19l1-5.5-4-3.8 5.4-.7Z',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8',
  home: 'M4 11.5 12 5l8 6.5M6.5 10v9.5h11V10M10 19.5V14h4v5.5',
  shops: 'M4 20h16M5.5 20V9.5h13V20M4 9.5 5.5 4h13L20 9.5M10 20v-5h4v5',
  list: 'M6 3.5h12v17l-3-2-3 2-3-2-3 2ZM9 8h6M9 12h6',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  plus: 'M12 5.5v13M5.5 12h13', minus: 'M5.5 12h13', x: 'M6.5 6.5l11 11M17.5 6.5l-11 11', check: 'm5.5 12.5 4.5 4.5L19 7.5',
  debitCard: 'M3.5 6h17v12h-17ZM3.5 10h17M7 14.5h4', creditCard: 'M3.5 6h17v12h-17ZM7 10h3v2.5H7ZM7 15.5h10', applePay: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3ZM11 18h2', cashOnDelivery: 'M3.5 7h17v10h-17ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6.5 12h.01M17.5 12h.01',
};
export const Icon = ({ name, size = 24 }) => (
  <svg className="ic" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={P[name]} />
  </svg>
);

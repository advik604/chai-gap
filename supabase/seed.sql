insert into questions (date, text, option_a, option_b)
select (now() at time zone 'Asia/Kolkata')::date + d, t, a, b
from (values
  (0,'Maggi should be','Soupy','Dry'),
  (1,'First thing in the morning','Chai','Coffee'),
  (2,'Better holiday','Mountains','Beach'),
  (3,'Biryani with potato','Yes please','No way'),
  (4,'Pani puri finisher','Sweet puri','Spicy water'),
  (5,'On a train, you take','Window seat','Upper berth'),
  (6,'Calls or texts?','Call me','Text me')
) as q(d,t,a,b);

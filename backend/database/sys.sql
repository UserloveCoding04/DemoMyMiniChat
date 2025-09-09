-- t?o user
create user QL_miniChat identified by "minichat123";
--C?p quy?n ðãng nh?p cho user
grant create session to QL_miniChat;
-- C?p quy?n t?o b?ng cho user
grant create table to QL_miniChat;
-- truoc khi nhap lieu phai cap quota tren tablespace
alter user QL_miniChat quota 200M on users;



-- Tao Bang Dang Nhap
create table Dang_Ky (
  username varchar2(50),
  email varchar2(100),
  pw varchar2(100),
  r_pw varchar2(100)
);
--Tao Khoa Chinh DangKy
alter table Dang_Ky add constraint PK_Dang_Ky PRIMARY KEY (username);
--Nhap Du Lieu Dang_Ky
insert into Dang_Ky (username, email, pw, r_pw)
values ('user01', 'user01@gmail.com', 'user01@123', 'user01@123');
insert into Dang_Ky (username, email, pw, r_pw)
values ('user02', 'user02@gmail.com', 'user02@123', 'user02@123');

select * from Dang_Ky;

--Tao Bang Bai_Viet
create table Bai_Viet (
  username varchar2(50),
  noi_dung clob,
  thoi_gian_dang_bai timestamp default current_timestamp,
  so_tim number default 0,
  so_dislike number default 0,
  so_cmt number default 0,
  id_bai_viet number
);

--Tao Bang Binh Luan
create table Binh_Luan (
  id_bai_viet number,
  username_cmt varchar2(50),
  noi_dung clob,
  so_tim_cmt number
);


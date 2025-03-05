export default interface UserAccount {
  memb_guid: number;
  memb___id: string;
  memb__pwd: string;
  memb_name: string;
  sno__numb: string | null;
  post_code: string | null;
  addr_info: string | null;
  addr_deta: string | null;
  tel__numb: string | null;
  phon_numb: string | null;
  mail_addr: string;
  fpas_ques: string | null;
  fpas_answ: string | null;
  job__code: string | null;
  appl_days: string | null;
  modi_days: string | null;
  out__days: string | null;
  true_days: string | null;
  mail_chek: string;
  bloc_code: string;
  ctl1_code: string;
  AccountLevel: number;
  AccountExpireDate: Date;
  vip: number;
  RewardPlayer: number;
  cash: number;
  LockPassword: number;
}

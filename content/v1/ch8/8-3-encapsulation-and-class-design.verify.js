module.exports = require("../../../scripts/java-checks.cjs")("v1-8-3", [
  {
    "name": "VD1: Tạo hợp lệ",
    "code": "Wallet w=new Wallet(20);System.out.print(w.balance());",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "20",
    "compileError": false
  },
  {
    "name": "VD2: Từ chối số dư đầu âm",
    "code": "Wallet w=new Wallet(-1);System.out.print(w.balance());",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD3: Nạp rồi rút",
    "code": "Wallet w=new Wallet(20);w.deposit(7);System.out.println(w.withdraw(12));System.out.print(w.balance());",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "true\n15",
    "compileError": false
  },
  {
    "name": "VD4: Không đủ số dư",
    "code": "Wallet w=new Wallet(20);System.out.println(w.withdraw(25));System.out.print(w.balance());",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "false\n20",
    "compileError": false
  },
  {
    "name": "VD5: Biên rút hết",
    "code": "Wallet w=new Wallet(20);System.out.println(w.withdraw(20));System.out.print(w.balance());",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "true\n0",
    "compileError": false
  },
  {
    "name": "VD6: Khoản nạp không dương",
    "code": "Wallet w=new Wallet(20);w.deposit(0);",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "!Exception:IllegalArgumentException",
    "compileError": false
  },
  {
    "name": "VD7: Sao chép bảo vệ dữ liệu",
    "code": "int[] input={4,7};Scores s=new Scores(input);input[0]=9;int[] got=s.values();got[1]=0;System.out.print(Arrays.toString(s.values()));",
    "members": "static class Scores{private int[] a;Scores(int[] a){this.a=a.clone();}int[] values(){return a.clone();}}",
    "expect": "[4, 7]",
    "compileError": false
  },
  {
    "name": "Câu1",
    "code": "System.out.print(0>=0);",
    "members": "",
    "expect": "true",
    "compileError": false
  },
  {
    "name": "Câu3",
    "code": "System.out.print(20-20);",
    "members": "",
    "expect": "0",
    "compileError": false
  },
  {
    "name": "Câu4",
    "code": "Wallet w=new Wallet(20);w.withdraw(25);System.out.print(w.balance());",
    "members": "static class Wallet{private int balance;Wallet(int start){if(start<0)throw new IllegalArgumentException(\"negative\");balance=start;}int balance(){return balance;}void deposit(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");balance=Math.addExact(balance,x);}boolean withdraw(int x){if(x<=0)throw new IllegalArgumentException(\"amount\");if(x>balance)return false;balance-=x;return true;}}",
    "expect": "20",
    "compileError": false
  }
]);

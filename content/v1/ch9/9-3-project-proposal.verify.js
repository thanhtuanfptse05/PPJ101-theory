module.exports = require("../../../scripts/java-checks.cjs")("v1-9-3", [
  {
    "name": "VD6: Minh chứng tiêu chí tìm kiếm",
    "code": "Catalog c=new Catalog();c.add(\"B1\");System.out.println(c.has(\"B1\"));System.out.print(c.has(\"B9\"));",
    "members": "static class Catalog{private ArrayList<String> ids=new ArrayList<>();void add(String id){if(id==null||id.isBlank()||ids.contains(id))throw new IllegalArgumentException();ids.add(id);}boolean has(String id){return ids.contains(id);}}",
    "expect": "true\nfalse",
    "compileError": false
  }
]);

//DB 연결
const { Connection } = require('oracledb');
const oracledb = require('oracledb');

async function getConnection(){
    let Connection;
    try{
        Connection = await oracledb.getConnection({
            user:'user207',
            password:'pass',
            connectString:'172.18.7.146:1521/xe'
        });
        console.log('DB 연결 성공');
        return Connection;
    }catch(err){
        console.log('DB 연결 오류', err.message);
    }
}

module.exports = {getConnection};
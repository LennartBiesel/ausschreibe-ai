<?php
if (!defined('ABSPATH')) {
    exit;
}


CLASS Bitrix{

    public static function getAllContacts(){
          $allContacts = [];
          $start = 0;
          $next = true;
          while ($next) {
              $url = 'https://bitrix.solarvent.com/rest/465/l6umwqw61nne094q/crm.contact.list.json?start='.$start;

              $curl = curl_init($url);
              curl_setopt($curl, CURLOPT_URL, $url);
              curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

              //for debug only!
              curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
              curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

              $result = json_decode(curl_exec($curl), true);
              if( $result === FALSE || isset($result['error'])){
                  die(curl_error($curl));
              }
              if( isset($result['result']) && count($result['result']) > 0){
                  for($i=0; $i < count($result['result']); $i++){
                      array_push($allContacts, $result['result'][$i]);
                    }
                  if(isset($result['next'])){
                      $start = $result['next'];
                  }else{
                    $next = false;
                  }
              }
              curl_close($curl);
        }
        return $allContacts;
    }

    public static function bitrixToYeastartId($bitrixId){

          $url = 'https://bitrix.solarvent.com/rest/465/79h2ic4w86mouruq/user.get.json?ID='.$bitrixId;

          $curl = curl_init($url);
          curl_setopt($curl, CURLOPT_URL, $url);
          curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

          //for debug only!
          curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
          curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

          $result = json_decode(curl_exec($curl), true);
          if( $result === FALSE ){
              die(curl_error($curl));
          }
          if( isset($result['result']) && count($result['result']) > 0 && isset($result['result'][0]['UF_PHONE_INNER']) && $result['result'][0]['UF_PHONE_INNER'] !== null){
              curl_close($curl);
              return $result['result'][0]['UF_PHONE_INNER'];

          }else{
              curl_close($curl);
              return 0;
          }
          curl_close($curl);

    }

    public static function yeastarToBitrixId($yeastarId){

          $url = 'https://bitrix.solarvent.com/rest/465/79h2ic4w86mouruq/user.get.json?FILTER[UF_PHONE_INNER]='.$yeastarId;

          $curl = curl_init($url);
          curl_setopt($curl, CURLOPT_URL, $url);
          curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

          //for debug only!
          curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
          curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

          $result = json_decode(curl_exec($curl), true);
          if( $result === FALSE ){
              die(curl_error($curl));
          }
          if( isset($result['result']) && count($result['result']) > 0 && isset($result['result'][0]['ID']) && $result['result'][0]['ID'] !== null){
              curl_close($curl);
              return $result['result'][0]['ID'];

          }else{
              curl_close($curl);
              return 0;
          }
          curl_close($curl);

    }

    public static function registerCall($yeasterId, $userId, $phoneNumber, $type=2){
          //https://training.bitrix24.com/rest_help/scope_telephony/telephony/telephony_externalcall_register.php
          $url = 'https://bitrix.solarvent.com/rest/465/0k7hw57jefpbqfct/telephony.externalcall.register.json?USER_PHONE_INNER=' . $yeasterId . '&USER_ID=' . $userId . '&PHONE_NUMBER=' . $phoneNumber . '&TYPE=' . $type;

          $curl = curl_init($url);
          curl_setopt($curl, CURLOPT_URL, $url);
          curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

          //for debug only!
          curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
          curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

          $result = json_decode(curl_exec($curl), true);
          if( $result === FALSE ){
              die(curl_error($curl));
          }
          if( isset($result['result']) && count($result['result']) > 0 && isset($result['CALL_ID']) ){
              curl_close($curl);
              return $result;

          }else{
              curl_close($curl);
              return $result;
          }
          curl_close($curl);

    }

    public static function callFinish($CALL_ID, $USER_ID, $STATUS_CODE = 200){

        $url = 'https://bitrix.solarvent.com/rest/465/2vu9pp29x3c4x3ix/telephony.externalcall.finish.json?CALL_ID=' . $CALL_ID . '&STATUS_CODE=' . $STATUS_CODE . '&USER_ID=' . $USER_ID;

        $curl = curl_init($url);
        curl_setopt($curl, CURLOPT_URL, $url);
        curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

        //for debug only!
        curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

        $result = json_decode(curl_exec($curl), true);
        if( $result === FALSE ){
            die(curl_error($curl));
        }

        curl_close($curl);
        exit();
    }

    public static function  getLeadById($leadId){

        $id = $leadId;
        if ( is_int( $id ) == 1){
            $id = (string) $leadId;
        }

        $url = 'https://bitrix.solarvent.com/rest/465/lya2i7hxrnrk2dpr/crm.lead.get.json?ID=' . $id;

        $curl = curl_init($url);
        curl_setopt($curl, CURLOPT_URL, $url);
        curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

        //for debug only!
        curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

        $result = json_decode(curl_exec($curl), true);
        if( $result === FALSE ){
            die(curl_error($curl));
        }else{
           return $result;
        }

        curl_close($curl);

      }

      public static function  getContactById($ContactId){

          $id = $ContactId;
          if ( is_int( $id ) == 1){
              $id = (string) $ContactId;
          }

          $url = 'https://bitrix.solarvent.com/rest/465/bwf7k0euma3env10/crm.contact.get.json?ID=' . $id;

          $curl = curl_init($url);
          curl_setopt($curl, CURLOPT_URL, $url);
          curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

          //for debug only!
          curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
          curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

          $result = json_decode(curl_exec($curl), true);
          if( $result === FALSE ){
              die(curl_error($curl));
          }else{
             return $result;
          }

          curl_close($curl);

        }

        public static function  getDealById($dealId){

            $id = $dealId;
            if ( is_int( $id ) == 1){
                $id = (string) $dealId;
            }

            $url = 'https://bitrix.solarvent.com/rest/465/yejudv4dpekxx6wj/crm.deal.get.json?ID=' . $id;

            $curl = curl_init($url);
            curl_setopt($curl, CURLOPT_URL, $url);
            curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);

            //for debug only!
            curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, false);
            curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);

            $result = json_decode(curl_exec($curl), true);
            if( $result === FALSE ){
                die(curl_error($curl));
            }else{
               return $result;
            }

            curl_close($curl);

          }

}
 ?>

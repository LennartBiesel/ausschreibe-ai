<?php
if (!defined('ABSPATH')) {
    exit;
}

define('PHONEBOOK_ID', 3);
define('PHONEBOOK_NAME', 'All Company Contacts_Phonebook');

CLASS Auth {

    public static function start($number){

      if ( !isset( $_SESSION['acessToken'] ) || !isset( $_SESSION['refreshToken'] ) ){
          $result = self::get();
          if( isset($result['access_token']) ){
            $_SESSION['acessToken'] = $result['access_token'];
          }
          if( isset($result['refreshToken']) ){
            $_SESSION['refreshToken'] = $result['refresh_token'];
          }
          return $result;
        } elseif ( isset($_SESSION['acessToken']) && $_SESSION['acessToken'] == null || isset($_SESSION['refreshToken']) && $_SESSION['refreshToken'] == null ) {
          $result = self::get();
          if( isset($result['access_token']) ){
            $_SESSION['acessToken'] = $result['access_token'];
          }
          if( isset($result['refreshToken']) ){
            $_SESSION['refreshToken'] = $result['refresh_token'];
          }
          return $result;

        } elseif ( $number == 1 ) { //for refreshing refresh token
          $result = self::get();
          if( isset($result['access_token']) ){
            $_SESSION['acessToken'] = $result['access_token'];
          }
          if( isset($result['refreshToken']) ){
            $_SESSION['refreshToken'] = $result['refresh_token'];
          }
          return $result;
        }
      return 0;
    }

    public static function get(){
          // API URL
          $url = 'http://192.168.168.20:80/openapi/v1.0/get_token';

          // Create a new cURL resource
          $ch = curl_init($url);

          // Setup request to send json via POST
          $data = array(
              'username' => 'WPTPmlz4cdgHLhQhfcTFVzQwq2WEmkAA',
              'password' => '8jmzR7umG328PycGFp05iJFF8ywOY8tN',
          );
          $payload = json_encode($data);

          // Attach encoded JSON string to the POST fields
          curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

          // Set the content type to application/json
          curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
          curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 GTB5');
          // Return response instead of outputting
          curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
          curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
          curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);


          // Execute the POST request
          $result = json_decode(curl_exec($ch), true);
          ////file_put_contents('request.log', json_encode($result), FILE_APPEND);
          if( $result === FALSE ){
              die(curl_error($ch));
          }
          if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
              //handle error
              return $result;
          }else{
              return $result;
              // Close cURL resource
          }
          curl_close($ch);
    }
    public static function refresh(){
          // API URL
          $url = 'http://192.168.168.20:80/openapi/v1.0/refresh_token';

          // Create a new cURL resource
          $ch = curl_init($url);

          // Setup request to send json via POST
          $data = array(
              'refresh_token' => $_SESSION['refreshToken']
          );
          $payload = json_encode($data);

          // Attach encoded JSON string to the POST fields
          curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

          // Set the content type to application/json
          curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
          curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 GTB5');
          // Return response instead of outputting
          curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
          curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
          curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);


          // Execute the POST request
          $result = json_decode(curl_exec($ch), true);
          if( $result === FALSE ){
              die(curl_error($ch));
          }
          if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
              //handle error
              if( $result['errmsg'] == "TOKEN EXPIRED" ){
                  $newTokens = self::start(1);
                  return 1;
              }
              return 0;
          }else{
              $_SESSION['acessToken'] = $result['access_token'];
              $_SESSION['refreshToken'] = $result['refresh_token'];
              return 1;
              // Close cURL resource
          }
          curl_close($ch);
    }

}
CLASS Contact{

    public static function event( $eventname, $searchTerm = '',  $addContactObjectArray = '', $editContactObjectArray = '', $deleteId = ''){

        if( $eventname == "List" ){

            $action = self::List();

            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::List();
                return $action;
            }
            return $action;

        }elseif( $eventname == "Search" ){

            $action = self::Search( $searchTerm );

            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::Search( $searchTerm );
                return $action;
            }

            return $action;
        }elseif( $eventname == "Add" ){

            $action = self::Add( $addContactObjectArray );

            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::Add( $addContactObjectArray );
                return $action;
            }

            return $action;
        }elseif( $eventname == "Edit" ){

            $action = self::Edit( $editContactObjectArray );

            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::Edit( $editContactObjectArray );
                return $action;
            }

            return $action;
        }elseif( $eventname == "Delete" ){

            $action = self::Delete( $deleteId );

            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::Delete( $deleteId );
                return $action;
            }

            return $action;
        }

    }
    public static function AddMultipleContactsFromBitrix(){
          $addArray = array();
          $List = Contact::event("List");
          $contacts = Bitrix::getAllContacts();
          $exist = false;
          for($n=0; $n < count($contacts); $n++){

            $current_bitrix = $contacts[$n];

            if($current_bitrix['HAS_PHONE'] == 'Y' && $current_bitrix['HAS_EMAIL'] == 'Y'){

                $contctById = Bitrix::getContactById($current_bitrix['ID']);
                $name = $contctById['result']['NAME'];
                $lastName = $contctById['result']['LAST_NAME'];
                $adress = $contctById['result']['ADDRESS'];
                $city = $contctById['result']['ADDRESS_CITY'];
                $zip = $contctById['result']['ADDRESS_POSTAL_CODE'];
                $phoneHOME = '';
                $phoneWork = '';
                $email = '';
                if( count($contctById['result']['PHONE']) > 0 ){

                    if($contctById['result']['PHONE'][0]['VALUE_TYPE'] == 'WORK'){
                        $phoneWork = getPhoneNumber($contctById['result']['PHONE'][0]['VALUE']);
                    }else{
                        $phoneHOME = getPhoneNumber($contctById['result']['PHONE'][0]['VALUE']);
                    }

                    if(isset($contctById['result']['PHONE'][1])  && $contctById['result']['PHONE'][1]['VALUE_TYPE'] == 'WORK'){
                        $phoneWork = getPhoneNumber($contctById['result']['PHONE'][1]['VALUE']);
                    }elseif(isset($contctById['result']['PHONE'][1])){
                        $phoneHOME = getPhoneNumber($contctById['result']['PHONE'][1]['VALUE']);
                    }

                }
                if( count($contctById['result']['EMAIL']) > 0 ){

                        $email = $contctById['result']['EMAIL'][0]['VALUE'];
                }
                //check list
                for($i = 0; $i < count($List['data']); $i++){

                    $current_yaester = $List['data'][$i];
                    $current_yeastar_email = $current_yaester['email'];
                    if( isset($email) && $email == $current_yeastar_email){
                        $exist = true;
                        break;
                    }

                }

                //check search
                $search = Contact::search( $email );
                if( isset($search['total_number']) && $search['total_number'] > 0){$exist == true;}
                if( $exist == true ){
                    $exist = false;
                }elseif( $exist == false ){
                      $numberlist = array();
                      if( isset($phoneWork) ){array_push($numberlist, array("num_type" => "business_number", "number" => $phoneWork));}
                      if( isset($phoneHOME) ){array_push($numberlist, array("num_type" => "home_number", "number" => $phoneHOME));}
                      $data = array(
                          'first_name' => $name,
                          'last_name' => $lastName,
                          'email' => $email,
                          'zip_code' => $zip,
                          'city' => $city,
                          'street' => $adress,
                          'phonebook_id_list' => array(PHONEBOOK_ID),
                          "number_list"=> $numberlist
                     );
                     $url = 'http://192.168.168.20:80/openapi/v1.0/company_contact/create?access_token='.$_SESSION['acessToken'];

                     // Create a new cURL resource
                     $ch = curl_init($url);
                     $payload = json_encode( $data );

                     // Attach encoded JSON string to the POST fields
                     curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

                     // Set the content type to application/json
                     curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
                     curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 GTB5');
                     // Return response instead of outputting
                     curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                     curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
                     curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);


                     // Execute the POST request
                     $result = json_decode(curl_exec($ch), true);
                     echo json_encode($result);
                     //file_put_contents('request.log', json_encode($result), FILE_APPEND);
                     curl_close($ch);
                }

            }

          }

    }

    public static function Add( $addContactObjectArray ){

        $add = false;
        $search = Contact::search( $addContactObjectArray['email'] );
        if( isset($search['total_number']) && $search['total_number'] > 0){
          $add == true;
        }
        if($add == false){


                $url = 'http://192.168.168.20:80/openapi/v1.0/company_contact/create?access_token='.$_SESSION['acessToken'];

                // Create a new cURL resource
                $ch = curl_init($url);

                // Setup request to send json via POST
                $data = array(
                    'first_name' => $addContactObjectArray['firstName'],
                    'last_name' => $addContactObjectArray['lastName'],
                    'email' => $addContactObjectArray['email'],
                    'phonebook_id_list' => array(PHONEBOOK_ID),
                    "number_list"=> array(
                          array(
                              "num_type" => "home_number",
                              "number" => $addContactObjectArray['number']

                          )
                    ),
               );
                $payload = json_encode( $data );

                // Attach encoded JSON string to the POST fields
                curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

                // Set the content type to application/json
                curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
                curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 GTB5');
                // Return response instead of outputting
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);


                // Execute the POST request
                $result = json_decode(curl_exec($ch), true);
                //file_put_contents('request.log', json_encode($result), FILE_APPEND);
                if( $result === FALSE ){
                    die(curl_error($ch));
                }
                if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
                    //handle error
                    return $result;
                }else{
                    return $result;
                    // Close cURL resource
                }
                curl_close($ch);
            }

    }

    public static function Edit( $editContactObjectArray ){



    }

    public static function Delete( $deleteId ){

          $url = 'http://192.168.168.20:80/openapi/v1.0/company_contact/delete?access_token='.$_SESSION['acessToken'];

          // Create a new cURL resource
          $ch = curl_init($url);

          // Setup request to send json via POST
          $data = array('id' => $deleteId);
          $payload = json_encode( $data );

          // Attach encoded JSON string to the POST fields
          curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

          // Set the content type to application/json
          curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
          curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 GTB5');
          // Return response instead of outputting
          curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
          curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
          curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);


          // Execute the POST request
          $result = json_decode(curl_exec($ch), true);
          if( $result === FALSE ){
              die(curl_error($ch));
          }
          if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
              //handle error
              return $result;
          }else{
              return $result;
              // Close cURL resource
          }
          curl_close($ch);

    }

    public static function List(){

          $url = 'http://192.168.168.20:80/openapi/v1.0/company_contact/list?access_token='.$_SESSION['acessToken'];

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
          if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
              //handle error
              return $result;
          }else{
              return $result;
              // Close cURL resource
          }
          curl_close($curl);

    }

    public static function search( $searchTerm ){

          $url = 'http://192.168.168.20:80/openapi/v1.0/company_contact/search?access_token='.$_SESSION['acessToken'].'&search_value=' . $searchTerm;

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
          if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
              //handle error
              return $result;
          }else{
              return $result;
              // Close cURL resource
          }
          curl_close($curl);

    }

}

CLASS Phonebook{

    public static function event( $eventname ){

        if( $eventname == "List" ){

            $action = self::List();
            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::List();
                return $action;
            }
            return $action;
        }

      }

      public static function List(){

            $url = 'http://192.168.168.20:80/openapi/v1.0/phonebook/list?access_token='.$_SESSION['acessToken'];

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
            if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
                //handle error
                return $result;
            }else{
                return $result;
                // Close cURL resource
            }
            curl_close($curl);

      }

}

CLASS CallControl{

    public static function event( $eventname, $phoneNumber = 0, $caller = 0){

        if( $eventname == "Make" ){

            $action = self::Make($phoneNumber, $caller);
            if( $action['errmsg'] == "TOKEN EXPIRED"){
                $result = Auth::refresh();
                $action = self::Make($phoneNumber, $caller);
                return 1;
            }
            return 1;
        }

    }

    public static function Make($phoneNumber, $caller){
          //file_put_contents('request.log', $phoneNumber, FILE_APPEND);
          //file_put_contents('request.log', $caller, FILE_APPEND);
          $url = 'http://192.168.168.20:80/openapi/v1.0/call/dial?access_token='.$_SESSION['acessToken'];

          // Create a new cURL resource
          $ch = curl_init($url);

          // Setup request to send json via POST
          $data = array(
              'caller' => $caller,
              'callee' => $phoneNumber,
              'dial_permission' => $caller,//30
              'auto_answer' => 'no',

          );
          $payload = json_encode( $data );

          // Attach encoded JSON string to the POST fields
          curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

          // Set the content type to application/json
          curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
          curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 GTB5');
          // Return response instead of outputting
          curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
          curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 0);
          curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, 0);


          // Execute the POST request
          $result = json_decode(curl_exec($ch), true);
          //file_put_contents('request.log', json_encode($result), FILE_APPEND);
          if( $result === FALSE ){
              die(curl_error($ch));
          }
          if( $result['errcode'] != 0 || $result['errmsg'] != "SUCCESS" ){
              //handle error
              return $result;
          }else{
              return $result;
              // Close cURL resource
          }
          curl_close($ch);

    }

}
function getPhoneNumber($dataBase){
    $dataBase = $dataBase;
    if ( is_int( $dataBase ) == 1){
        $dataBase = (string) $dataBase;
    }
    $replace0 = str_replace('(', '', $dataBase);
    $replace1 = str_replace(')', '', $replace0);
    $replace2 = str_replace(' ', '', $replace1);
    $replace3 = str_replace('/', '', $replace2);
    $replace4 = str_replace('-', '', $replace3);
    if( substr( $replace4, 0, 5 ) === '00490' ){
        $i = 4;
        $newDataModi = substr_replace($replace4, '', $i, 1);
        return $newDataModi;
    }
    if( substr( $replace4, 0, 4 ) === '+490' ){
        $i = 3;
        $newDataModi = substr_replace($replace4, '', $i, 1);
        return $newDataModi;
    }
    if( substr( $replace4, 0, 2 ) === '+0' ){
        $i = 0;
        $newDataModi = substr_replace($replace4, '', $i, 1);
        return $newDataModi;
      }
    return $replace4;
}
 ?>
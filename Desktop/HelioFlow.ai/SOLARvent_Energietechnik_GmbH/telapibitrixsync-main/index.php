<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

define('ABSPATH', 'telapi');
require __DIR__ . '/class_phone.php';
require __DIR__ . '/class_bitrix.php';
//define the phonebook where contacts ar get saved
if ( isset($_GET['contactFromBitrix']) &&  $_GET['contactFromBitrix'] == 1){

    $addContacts = Contact::AddMultipleContactsFromBitrix();
    exit();

}elseif ($_SERVER["REQUEST_METHOD"] !== "POST"){
    exit();
}

if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

$result = Auth::start(0);//return 1 if requestet new acess or refresh token else if in session exist return 0



if ( isset( $_REQUEST['event'] ) && $_REQUEST['event'] == "ONEXTERNALCALLSTART" ) {
        //get ID
        if ( isset( $_REQUEST['data'] ) && isset( $_REQUEST['data']['USER_ID'] ) && $_REQUEST['data']['USER_ID'] !== '' && isset( $_REQUEST['data']['PHONE_NUMBER'] ) && $_REQUEST['data']['PHONE_NUMBER'] !== '' ){
                $bitrixId = $_REQUEST['data']['USER_ID'];
                $yeastarId = Bitrix::bitrixToYeastartId($bitrixId);
                $phonenumber = $_REQUEST['data']['PHONE_NUMBER'];
                $result = CallControl::event("Make", $phonenumber, $yeastarId);

        }else{
            exit();
        }
}elseif( isset( $_REQUEST['event'] ) && $_REQUEST['event'] == "ONEXTERNALCALLEND" ){
        $req_dump = print_r($_REQUEST, true);
        $fp = file_put_contents('request.log', $req_dump, FILE_APPEND);
}elseif ( isset( $_REQUEST['event'] ) && $_REQUEST['event'] == "ONCRMLEADADD" ) {

        $leadId = $_REQUEST['data']['FIELDS']['ID'];
        $result = Bitrix::getLeadById($leadId);

        //exit if result has no telephone or dont exist or error exit
        if( !isset($result['result']) || !isset($result['result']['HAS_PHONE']) || $result['result']['HAS_PHONE'] !== "Y"){exit;}

        //build basic array
        $addContactObjectArray = array(
              'firstName' => $result['result']['NAME'],
              'lastName' => $result['result']['LAST_NAME']
        );

        //add phone and email to array if exist
        if( $result['result']['HAS_PHONE'] == "Y"){$addContactObjectArray['number'] = $result['result']['PHONE'][0]['VALUE'];}
        if( $result['result']['HAS_EMAIL'] == "Y"){$addContactObjectArray['email'] = $result['result']['EMAIL'][0]['VALUE'];}
        $eventname = 'Add';
        $result2 = Contact::event( $eventname, '',  $addContactObjectArray );
        exit();

}elseif ( isset( $_REQUEST['event'] ) && $_REQUEST['event'] == "ONCRMCONTACTADD" ) {
        $req_dump = print_r($_REQUEST, true);
        $fp = file_put_contents('request.log', $req_dump, FILE_APPEND);
        $contactId = $_REQUEST['data']['FIELDS']['ID'];
        $result = Bitrix::getContactById($contactId);

        //exit if result has no telephone or dont exist or error exit
        if( !isset($result['result']) || !isset($result['result']['PHONE']) || count($result['result']['PHONE']) == 0){exit;}

        //build basic array
        $addContactObjectArray = array(
              'firstName' => $result['result']['NAME'],
              'lastName' => $result['result']['LAST_NAME']
        );

        //add phone and email to array if exist
        if( $result['result']['HAS_PHONE'] == "Y"){$addContactObjectArray['number'] = $result['result']['PHONE'][0]['VALUE'];}
        if( $result['result']['HAS_EMAIL'] == "Y"){$addContactObjectArray['email'] = $result['result']['EMAIL'][0]['VALUE'];}
        $eventname = 'Add';
        $result2 = Contact::event( $eventname, '',  $addContactObjectArray );
        exit();
}




?>

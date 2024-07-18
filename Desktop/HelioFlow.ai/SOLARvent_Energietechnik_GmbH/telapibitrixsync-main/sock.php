<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
//exit;

define('ABSPATH', 'telapi');//define constant for classes files to prevent acess
//root = /home/bitrix/www
require_once('vendor/autoload.php');//socket client
require_once('class_phone.php');//classes for the phone API
require_once('class_bitrix.php');//class for the bitrix api

if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
set_time_limit ( 0 );
if( !isset($_SESSION) || !isset($_SESSION['acessToken']) || $_SESSION['acessToken'] == null){
    $result = Auth::start(0);
}

start_socket();

function start_socket(){
    \Ratchet\Client\connect('ws://192.168.168.20:80/openapi/v1.0/subscribe?access_token='.$_SESSION['acessToken'])->then(function($conn) {
        $conn->on('message', function($msg) use ($conn) {
            //echo "Received: {$msg}\n";
            $message = json_decode($msg, true);
            if( isset($message['type']) && isset($message['msg']) && $message['type'] == 30011 ){// 30011 call events

                $msg = json_decode($message['msg'], true);
                //variables to find
                $memberStatus = '';
                $memberStatusInbound = '';
                $yeasterId = '';
                $externelCallNumber = '';
                $isInbound = ''; //true incomming call false outgoing call

                //for loop start
                for( $i=0; $i<count($msg['members']); $i++){
                    if( isset($msg['members'][$i]['extension']) && $msg['members'][$i]['extension']['member_status'] == "ANSWER"){

                        $memberStatus = $msg['members'][$i]['extension']['member_status']; //"ALERT, BYE, ANSWERED etc." https://help.yeastar.com/en/p-series-cloud-edition/developer-guide/event-call-status-changed.html
                        $yeasterId = $msg['members'][$i]['extension']['number'];

                    }elseif( isset($msg['members'][$i]['inbound']) ){//if incomming call

                        if ( isset($msg['members'][$i]['inbound']['from']) && isset($msg['members'][$i]['inbound']['to']) ){

                            if( isset($msg['members'][$i]['inbound']['member_status']) ){

                                $memberStatusInbound = $msg['members'][$i]['inbound']['member_status']; //"ALERT, BYE, ANSWERED etc." https://help.yeastar.com/en/p-series-cloud-edition/developer-guide/event-call-status-changed.html
                                if( $memberStatus == "ANSWER" ||  $memberStatus == 'ANSWERED'){//is not id a group
                                    //echo "Received:". json_encode($msg) ."\n";
                                    $externelCallNumber = $msg['members'][$i]['inbound']['from'];
                                    $isInbound = true;
                                }


                            }
                        }
                    }elseif( isset($msg['members'][$i]['outbound'])){//if outgoing call
                        if ( isset($msg['members'][$i]['outbound']['from']) && isset($msg['members'][$i]['outbound']['to']) ){
                            if( isset($msg['members'][$i]['outbound']['member_status']) ){
                                $externelCallNumber = $msg['members'][$i]['outbound']['to'];
                                $yeasterId = $msg['members'][$i]['outbound']['from'];
                                $memberStatus = $msg['members'][$i]['outbound']['member_status']; //"ALERT, BYE, ANSWERED etc." https://help.yeastar.com/en/p-series-cloud-edition/developer-guide/event-call-status-changed.html
                                $isInbound = false;
                                if( $memberStatus == "BYE" ){
                                  //call is finished
                                  //$conn->close();
                                }elseif( $memberStatus == "ANSWER" ){
                                  //call is answered
                                  //$conn->close();
                                }
                              }
                        }

                    }
                }
                //for loop end
                //echo $memberStatus . $yeasterId . $externelCallNumber . $memberStatusInbound . json_encode($isInbound);
                if( $isInbound == true && $memberStatus == "ANSWER" && $memberStatusInbound == "ANSWERED"){
                  //echo 5;
                    $run = bitrix_start_inbound_call($yeasterId, $externelCallNumber);
                }
            }
            //file_put_contents("request.log", json_encode($msg), FILE_APPEND);
            //$conn->close();
        });

        $conn->on('close', function($code = null, $reason = null) {
            //echo "Connection closed ({$code} - {$reason})\n";
            if($code = "1006"){
                start_socket();
                //file_put_contents('request.log', "restart", FILE_APPEND);
                //file_put_contents('request.log', "code=".$code, FILE_APPEND);
                //echo "restart";
            }
        });

        $conn->send('{"topic_list":[30011,30008]}');
        /*
        for($i=0;$i<0;$i++){
            sleep(5);
            $conn->send('heartbeat');
        }
        */
    }, function ($e) {
          $message = $e->getMessage();
        if (strpos($message, "TOKEN EXPIRED")) {
          $result = Auth::start(1);
          //file_put_contents('request.log', $result, FILE_APPEND);
          start_socket();
        }else{
          //file_put_contents('request.log', json_encode($message), FILE_APPEND);
          echo $message;
        }
    });
}


//function to create task with help from the bitrix class
function bitrix_start_inbound_call($yeasterId, $externelCallNumber){

      $bitrixId = Bitrix::yeastarToBitrixId($yeasterId);
      echo json_encode($bitrixId);
      if($bitrixId == 0){return 0;}//return 0 if error

      $register = Bitrix::registerCall($yeasterId, $bitrixId, $externelCallNumber, $type=2);
      if($register == 1){
        return 1;
      }else{
        return 0;
      }

}
 ?>

(function ($){
"use strict";
$(document).ready(function (){
$(document).on("blur input",
"input[data-username-validation]",
function (e){
e.stopImmediatePropagation();
},
);
$(document).on("blur",
'input[name*="twitter"], input[name*="wpuf_social_twitter"], input[data-username-validation]',
function (e){
var $field=$(this);
var value=$field.val().trim();
var $wrapper=$field.closest(".wpuf-fields");
var $errorMsg=$wrapper.find(".wpuf-twitter-error");
if(!isTwitterField($field)){
return;
}
$wrapper.find(".wpuf-error-msg").remove();
$field.removeClass("wpuf-error");
if(value===""){
return;
}
if(!validateTwitterField(value, $field)){
$field.addClass("wpuf-error");
var errorMessage=getTwitterErrorMessage($field);
$wrapper.append('<span class="wpuf-error-msg wpuf-twitter-error">' +
errorMessage +
"</span>",
);
}},
);
$(document).on("input",
'input[name*="twitter"], input[name*="wpuf_social_twitter"], input[data-username-validation]',
function (e){
var $field=$(this);
var value=$field.val().trim();
var $wrapper=$field.closest(".wpuf-fields");
var $errorMsg=$wrapper.find(".wpuf-twitter-error");
if(!isTwitterField($field)){
return;
}
$wrapper.find(".wpuf-error-msg").remove();
$field.removeClass("wpuf-error");
if(value!==""&&!validateTwitterField(value, $field)){
$field.addClass("wpuf-error");
var errorMessage=getTwitterErrorMessage($field);
$wrapper.append('<span class="wpuf-error-msg wpuf-twitter-error">' +
errorMessage +
"</span>",
);
}},
);
$(document).on("submit", "form.wpuf-form-add", function (e){
var isValid=true;
var $form=$(this);
$form
.find('input[name*="twitter"], input[name*="wpuf_social_twitter"], input[data-username-validation]',
)
.each(function (){
var $field=$(this);
if(!isTwitterField($field)){
return;
}
var value=$field.val().trim();
var $wrapper=$field.closest(".wpuf-fields");
var $errorMsg=$wrapper.find(".wpuf-twitter-error");
$wrapper.find(".wpuf-error-msg").remove();
$field.removeClass("wpuf-error");
if(value!==""&&!validateTwitterField(value, $field)){
isValid=false;
$field.addClass("wpuf-error");
var errorMessage=getTwitterErrorMessage($field);
$wrapper.append('<span class="wpuf-error-msg wpuf-twitter-error">' +
errorMessage +
"</span>",
);
}});
if(!isValid){
e.preventDefault();
var $firstError=$form.find(".wpuf-error").first();
if($firstError.length){
$("html, body").animate({
scrollTop: $firstError.offset().top - 100,
},
500,
);
}}
});
});
function isTwitterField($field){
var fieldName=$field.attr("name")||"";
var hasValidationAttr =
$field.attr("data-username-validation")!==undefined;
var isTwitterName =
fieldName.includes("twitter") ||
fieldName.includes("wpuf_social_twitter");
return hasValidationAttr||isTwitterName;
}
function getTwitterErrorMessage($field){
var validationType =
$field.data("username-validation") ||
$field.attr("data-username-validation") ||
"strict";
if(validationType==="strict"){
return "Please enter a valid X (Twitter) username (without @).";
}
return wpuf_frontend.error_message.twitter_url;
}
function validateTwitterField(value, $field){
var validationType =
$field.data("username-validation") ||
$field.attr("data-username-validation") ||
"strict";
var usernamePattern;
if(validationType==="strict"){
usernamePattern=/^[a-zA-Z0-9_]{1,15}$/;
}else{
usernamePattern=/^@?[a-zA-Z0-9_]{1,15}$/;
}
var urlPattern =
/^(https?:\/\/)?(www\.)?(twitter\.com|x\.com)\/[a-zA-Z0-9_]{1,15}\/?$/i;
if(validationType==="strict"){
return usernamePattern.test(value);
}
return usernamePattern.test(value)||urlPattern.test(value);
}
if(typeof wpuf_frontend==="undefined"){
window.wpuf_frontend={};}
if(typeof wpuf_frontend.error_message==="undefined"){
wpuf_frontend.error_message={};}
wpuf_frontend.error_message.twitter_url =
"Please enter a valid X (Twitter) URL.";
wpuf_frontend.error_message.twitter_username =
"Please enter a valid X (Twitter) username (without @).";
})(jQuery);
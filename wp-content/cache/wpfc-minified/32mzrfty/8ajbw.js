(function($){
'use strict';
var WPUF_Field_Initializer={
isInitializing: false,
init: function(){
this.initDateFields();
this.initCountryFields();
this.initRatingFields();
this.initFileFields();
this.bindEvents();
},
initDateFields: function(){
if(this.isInitializing){
return;
}
var dateFields=$('.wpuf-date-field:not(.wpuf-initialized)');
if(dateFields.length===0){
return;
}
this.isInitializing=true;
dateFields.each(function(index){
var $field=$(this);
if($field.hasClass('hasDatepicker')){
try {
$field.datepicker('destroy');
} catch (error){
$field.removeClass('hasDatepicker');
}}
if($field.hasClass('hasTimepicker')){
try {
$field.datetimepicker('destroy');
} catch (error){
$field.removeClass('hasTimepicker');
}}
var format=$field.data('format')||'dd/mm/yy';
var timeEnabled=$field.data('time')==='yes';
var mintime=$field.data('mintime');
var maxtime=$field.data('maxtime');
var dateConfig={
dateFormat: format,
changeMonth: true,
changeYear: true,
yearRange: '-100:+20'
};
if(mintime||maxtime){
if(mintime){
var mintimeParts=mintime.split('-');
dateConfig.minDate=new Date(mintimeParts[2], mintimeParts[1] - 1, mintimeParts[0]);
}
if(maxtime){
var maxtimeParts=maxtime.split('-');
dateConfig.maxDate=new Date(maxtimeParts[2], maxtimeParts[1] - 1, maxtimeParts[0]);
}}
try {
if(timeEnabled){
$field.datetimepicker(dateConfig);
}else{
$field.datepicker(dateConfig);
}
$field.addClass('wpuf-initialized');
} catch (error){
}});
this.isInitializing=false;
},
initCountryFields: function(){
if(this.isInitializing){
return;
}
var countryFields=$('select[data-countries]:not(.wpuf-initialized)');
if(countryFields.length===0){
return;
}
if(typeof $.fn.selectize==='undefined'){
return;
}
this.isInitializing=true;
countryFields.each(function(index){
var $field=$(this);
if($field.hasClass('selectized')){
try {
$field[0].selectize.destroy();
} catch (error){
$field.removeClass('selectized');
}}
try {
var countriesData=$field.data('countries');
var bannedCountriesData=$field.data('banned-countries');
var allowedCountriesData=$field.data('allowed-countries');
var countries=[];
var bannedCountries=[];
var allowedCountries=[];
if(countriesData){
if(typeof countriesData==='string'){
try {
countries=JSON.parse(countriesData);
} catch (e){
countries=[];
}}else if(Array.isArray(countriesData)){
countries=countriesData;
}else{
countries=[];
}}
if(bannedCountriesData){
if(typeof bannedCountriesData==='string'){
try {
bannedCountries=JSON.parse(bannedCountriesData);
} catch (e){
bannedCountries=[];
}}else if(Array.isArray(bannedCountriesData)){
bannedCountries=bannedCountriesData;
}}
if(allowedCountriesData){
if(typeof allowedCountriesData==='string'){
try {
allowedCountries=JSON.parse(allowedCountriesData);
} catch (e){
allowedCountries=[];
}}else if(Array.isArray(allowedCountriesData)){
allowedCountries=allowedCountriesData;
}}
var listVisibilityOption=$field.data('list-visibility-option')||'all';
var selectedCountry=$field.data('selected-country')||'';
var options=[];
if(!Array.isArray(countries)){
if(typeof countries==='object'&&countries!==null){
var countriesArray=[];
for (var code in countries){
if(countries.hasOwnProperty(code)){
countriesArray.push({
code: code,
name: countries[code]
});
}}
countries=countriesArray;
}else{
countries=[];
}}
if(listVisibilityOption==='hide'){
countries.forEach(function(country){
if(bannedCountries.indexOf(country.code)===-1){
options.push({
value: country.code,
text: country.name
});
}});
}else if(listVisibilityOption==='show'){
allowedCountries.forEach(function(countryCode){
var country=countries.find(function(c){ return c.code===countryCode; });
if(country){
options.push({
value: country.code,
text: country.name
});
}});
}else{
countries.forEach(function(country){
options.push({
value: country.code,
text: country.name
});
});
}
if(typeof $.fn.selectize!=='undefined'){
$field.selectize({
options: options,
items: selectedCountry ? [selectedCountry]:[],
placeholder: 'Select a country',
allowEmptyOption: true
});
$field.addClass('wpuf-initialized');
}else{
$field.empty();
$field.append('<option value="">Select a country</option>');
options.forEach(function(option){
var selected=option.value===selectedCountry ? 'selected':'';
$field.append('<option value="' + option.value + '" ' + selected + '>' + option.text + '</option>');
});
$field.addClass('wpuf-initialized');
}} catch (error){
}});
this.isInitializing=false;
},
initPhoneFields: function(){
if(this.isInitializing){
return;
}
var phoneFields=$('input[type="tel"], input.wpuf_telephone:not(.wpuf-initialized)');
if(phoneFields.length===0){
return;
}
if(typeof window.intlTelInput==='undefined'){
return;
}
this.isInitializing=true;
this.isInitializing=false;
},
initRatingFields: function(){
$('.wpuf-ratings:not(.wpuf-initialized)').each(function(){
var $field=$(this);
if($field.hasClass('br-theme-css-stars')){
$field.barrating('destroy');
}
try {
$field.barrating({
theme: 'css-stars'
});
$field.addClass('wpuf-initialized');
} catch (error){
}});
},
initFileFields: function(){
$('.wpuf-file-upload:not(.wpuf-initialized)').each(function(){
var $field=$(this);
var uniqueId=$field.data('unique-id');
var fieldName=$field.data('field-name');
var count=$field.data('count')||1;
var allowedExt=$field.data('allowed-ext')||'';
var maxSize=$field.data('max-size')||1024;
if(uniqueId&&fieldName){
try {
var uploader=new WPUF_Uploader(
'wpuf-' + uniqueId + '-pickfiles',
'wpuf-' + uniqueId + '-upload-container',
count,
fieldName,
allowedExt,
maxSize
);
if(typeof wpuf_plupload_items!=='undefined'){
wpuf_plupload_items.push(uploader);
}
$field.addClass('wpuf-initialized');
} catch (error){
}}
});
},
cleanupInitializedFields: function($container){
if(!$container){
$container=$('body');
}
var initializedFields=$container.find('.wpuf-initialized');
initializedFields.each(function(){
var $field=$(this);
$field.removeClass('wpuf-initialized');
if($field.hasClass('hasDatepicker')){
try {
$field.datepicker('destroy');
} catch (error){
$field.removeClass('hasDatepicker');
$field.siblings('.ui-datepicker').remove();
}}
if($field.hasClass('hasTimepicker')){
try {
$field.datetimepicker('destroy');
} catch (error){
$field.removeClass('hasTimepicker');
$field.siblings('.ui-datetimepicker').remove();
}}
if($field.hasClass('br-theme-css-stars')){
try {
$field.barrating('destroy');
} catch (error){
$field.removeClass('br-theme-css-stars');
$field.siblings('.br-wrapper').remove();
}}
if($field.hasClass('selectized')&&$field[0].selectize){
try {
$field[0].selectize.destroy();
} catch (error){
$field.removeClass('selectized');
$field.siblings('.selectize-control').remove();
}}
if($field.hasClass('iti')){
try {
$field.intlTelInput('destroy');
} catch (error){
$field.removeClass('iti');
$field.siblings('.iti').remove();
}}
});
},
bindEvents: function(){
$(document).on('wpuf-repeat-instance-added', function(event, $newInstance){
WPUF_Field_Initializer.cleanupInitializedFields($newInstance);
setTimeout(function(){
WPUF_Field_Initializer.initDateFields();
WPUF_Field_Initializer.initCountryFields();
WPUF_Field_Initializer.initRatingFields();
WPUF_Field_Initializer.initFileFields();
}, 200);
});
$(document).on('wpuf-conditional-logic-updated', function(){
WPUF_Field_Initializer.initDateFields();
WPUF_Field_Initializer.initCountryFields();
WPUF_Field_Initializer.initRatingFields();
WPUF_Field_Initializer.initFileFields();
});
},
reinitialize: function(){
this.initDateFields();
this.initCountryFields();
this.initRatingFields();
this.initFileFields();
}};
$(document).ready(function(){
if(typeof WPUF_Field_Initializer!=='undefined'&&typeof WPUF_Field_Initializer.init==='function'){
WPUF_Field_Initializer.init();
}});
window.WPUF_Field_Initializer=WPUF_Field_Initializer;
})(jQuery);
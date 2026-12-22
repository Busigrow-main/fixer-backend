# Graph Report - fixer-backend-erp  (2026-12-22)

## Corpus Check
- 421 files · ~255,932 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .example 3, .conf 1)

## Summary
- 4322 nodes · 12464 edges · 230 communities (112 shown, 118 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 601 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ad6c7149`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- technician-onboarding.service.ts
- people.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- @nestjs/common
- shop.spec.ts
- appliance.dto.ts
- BookingsService
- PayService
- erp.service.ts
- fixxer-code.ts
- leads.service.ts
- PayService
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- RecordSettlementPaymentDto
- settlement.ts
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- StaffController
- elasticsearch
- compilerOptions
- AuthService
- stock.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- TechniciansService
- technician-jobs.controller.ts
- BranchScopedRequest
- PerformanceSummaryController
- appliance.schema.ts
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- settlements.service.spec.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- UpdateOpsPendingWorkDto
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- TechnicianScheduleService
- booking.schema.ts
- TechnicianEngineService
- seed-spare-parts.js
- MoneyService
- upload-to-cloudinary.ts
- StockService
- PartOrdersController
- app.controller.ts
- .assignTechnician
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- @nestjs/schedule
- branch-scope.guard.ts
- service-performance-summary.schema.ts
- OffersService
- jest
- booking-change-history.ts
- appliance-types.ts
- SparePartsController
- fix-spare-part-unit-prices.js
- technicians.service.ts
- eslint.config.mjs
- TechnicianPartRequestsController
- TechnicianProfileController
- case-promise.dto.ts
- part-order.schema.ts
- SettlementsService
- SearchService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- mongoose
- people.service.spec.ts
- EmailOtpService
- InstallationController
- CasePromiseService
- fixxer-autodeploy.sh
- AddCartItemDto
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- BranchReportService
- ShopPartHelpQueryDto
- quality-checks.sh
- JobPaymentAdminController
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- notifications.service.ts
- cart.schema.ts
- branchFilter
- search.module.ts
- SignDayDto
- UpdateServiceablePincodeDto
- BookingsController
- SettlementPaymentStatus
- SettlementAdjustment
- AdminPartRequestsController
- .bulkUpload
- EmailPreviewController
- ops-queue.service.ts
- EmailOtpSession
- SparePartsService
- ContactAttempt
- seed-admin.js
- overrides
- seed-allowed-pincodes.ts
- FeedbackController
- bookings.controller.ts
- job-completion.service.ts
- PeopleService
- RateCard
- OtpSession
- RefreshToken
- PerformanceSummaryModule
- CreateSparePartDto

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 188 edges
2. `mongoose` - 179 edges
3. `@nestjs/mongoose` - 178 edges
4. `Roles()` - 111 edges
5. `BookingsService` - 91 edges
6. `BookingDocument` - 68 edges
7. `Booking` - 66 edges
8. `CurrentTechnician` - 65 edges
9. `@nestjs/swagger` - 61 edges
10. `AdminController` - 58 edges

## Surprising Connections (you probably didn't know these)
- `OpsController` --references--> `Roles()`  [EXTRACTED]
  src/ops/ops.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `buildJobsService()` --calls--> `TechnicianJobsService`  [EXTRACTED]
  src/technician-platform/jobs/technician-activity-status.spec.ts → src/technician-platform/jobs/technician-jobs.service.ts
- `makeService()` --calls--> `AdminService`  [EXTRACTED]
  src/admin/admin.service.spec.ts → src/admin/admin.service.ts

## Import Cycles
- None detected.

## Communities (230 total, 118 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (32): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, Booking (+24 more)

### Community 4 - "technician-onboarding.service.ts"
Cohesion: 0.10
Nodes (12): OnboardingProgressHelper, INVENTORY_PART_COMMISSION_RATE, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY, SELF_PART_PLATFORM_FEE, AllowedPincode (+4 more)

### Community 5 - "people.module.ts"
Cohesion: 0.09
Nodes (15): assertValidCalendarDate(), isValidCalendarDate(), PUNCHES, ShadowPayRunEarnings, ShadowPayRunRow, Availability, AvailabilityDocument, AvailabilityWindow (+7 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (22): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+14 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 9 - "AppliancesController"
Cohesion: 0.11
Nodes (4): AppliancesController, AppliancesService, ApplianceResponseDto, ApplianceDocument

### Community 10 - "@nestjs/common"
Cohesion: 0.04
Nodes (52): @nestjs/common, @nestjs/mongoose, AdminModule, AppModule, AppliancesModule, Appliance, ApplianceSchema, AuthModule (+44 more)

### Community 11 - "shop.spec.ts"
Cohesion: 0.18
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.23
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.10
Nodes (4): BookingAuditContext, BookingsService, getServiceNow(), collectPartsFromVisits()

### Community 14 - "PayService"
Cohesion: 0.16
Nodes (3): objectId(), PayService, PayRates

### Community 15 - "erp.service.ts"
Cohesion: 0.14
Nodes (31): istDayRange(), assertNotInPast(), assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isFixxerStaff() (+23 more)

### Community 16 - "fixxer-code.ts"
Cohesion: 0.16
Nodes (13): JwtStrategy, sealCode(), assertFixxerCodeConfigured(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch() (+5 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "PayService"
Cohesion: 0.07
Nodes (15): PayController, CreatePayRequestDto, CreateRateCardDto, DecideDto, DisputeEarningDto, PayMonthDto, PayTermsDto, ProposeAmountDto (+7 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.12
Nodes (33): activeJobQuery(), assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+25 more)

### Community 21 - "TechnicianPlatformAdminController"
Cohesion: 0.08
Nodes (3): TechnicianAdminService, TechnicianPlatformAdminController, TechnicianVerificationService

### Community 22 - "class-validator"
Cohesion: 0.06
Nodes (8): class-transformer, class-validator, UpdateFeedbackFollowUpDto, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto, BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.16
Nodes (13): @nestjs/passport, @nestjs/swagger, Roles(), RolesGuard, JWT_AUTH, AdminRequest, CreateOfferDto, AdminRequest (+5 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.07
Nodes (30): CustomerApplianceDocument, SparePart, SparePartDocument, SparePartSchema, JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument (+22 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+29 more)

### Community 29 - "UsersService"
Cohesion: 0.14
Nodes (7): bcrypt, @nestjs/jwt, AuthTokens, RefreshTokenDocument, UserDocument, isDuplicateKey(), UsersService

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.07
Nodes (35): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+27 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.09
Nodes (20): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+12 more)

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 35 - "JobCompletionService"
Cohesion: 0.13
Nodes (3): PaymentMethod, JobCompletionController, JobCompletionService

### Community 36 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 37 - "settlement.ts"
Cohesion: 0.05
Nodes (43): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax() (+35 more)

### Community 38 - "TechnicianAuthService"
Cohesion: 0.10
Nodes (5): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService, OtpSessionDocument

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "StaffController"
Cohesion: 0.08
Nodes (8): STAFF_ROLES, StaffController, CreateBranchDto, CreateStaffDto, SetPasswordDto, StaffAccessDto, StaffService, VISIT_STATUSES

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "AuthService"
Cohesion: 0.16
Nodes (4): passport-local@^1.0.0, passport-local, AuthService, LocalStrategy

### Community 47 - "stock.service.ts"
Cohesion: 0.06
Nodes (42): CasePromise, CasePromiseDocument, JobRow, percentile(), DeskCaller, FIELD_NAMES, OPS_OWNER, SETTLEMENT_STEP (+34 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.10
Nodes (31): ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, SEED_JSON, skuImageDir(), STOCK_UPLOAD_JSON, VERIFY_REPORT_JSON (+23 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.13
Nodes (17): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), DEFAULT_MIN_GALLERY_BYTES, DEFAULT_MIN_HEIGHT (+9 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.15
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 54 - "TechniciansService"
Cohesion: 0.05
Nodes (5): RejectApplicationDto, TechnicianProfileService, TechniciansController, build(), TechniciansService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "appliance.schema.ts"
Cohesion: 0.10
Nodes (18): DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs, PhysicalSpecs (+10 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.17
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.20
Nodes (3): ApplianceOrderItemDto, ContactDataDto, OrderItemDto

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.17
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "settlements.service.spec.ts"
Cohesion: 0.08
Nodes (41): supertest, Feedback, FeedbackDocument, FeedbackSchema, PayRequest, PayRequestDocument, PayRequestSchema, ACTIVE_BOOKING_STATUSES (+33 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.09
Nodes (8): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopService, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.16
Nodes (22): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), validateImageFile() (+14 more)

### Community 70 - "UpdateOpsPendingWorkDto"
Cohesion: 0.06
Nodes (4): UpdateOpsPendingWorkDto, OpsController, formatAge(), OpsThresholds

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "TechnicianScheduleService"
Cohesion: 0.14
Nodes (5): BookingSlotShiftScheduler, formatIstHm(), fitsBooking(), offRota(), TechnicianScheduleService

### Community 76 - "booking.schema.ts"
Cohesion: 0.09
Nodes (29): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+21 more)

### Community 77 - "TechnicianEngineService"
Cohesion: 0.12
Nodes (4): TechnicianEngineService, toHttp(), buildJobsService(), buildProfile()

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "MoneyService"
Cohesion: 0.05
Nodes (19): MoneyController, toPaise(), AcceptHandoverDto, CountHandoverDto, IgnoreBankLineDto, ImportBankLinesDto, MatchBankLineDto, OpenHandoverDto (+11 more)

### Community 80 - "upload-to-cloudinary.ts"
Cohesion: 0.21
Nodes (19): getArg(), getArgNumber(), parseArgs(), filterBySku(), loadStockUpload(), parseCapacityTon(), parseModelCode(), parseSeries() (+11 more)

### Community 81 - "StockService"
Cohesion: 0.06
Nodes (17): StockController, ApproveDto, ClearQuarantineDto, ConsumableDto, CountDto, CreatePurchaseOrderDto, JobExpenseDto, MoveDto (+9 more)

### Community 84 - ".assignTechnician"
Cohesion: 0.21
Nodes (6): isTechOccupyingStatus(), describeSlotClash(), formatServiceTime(), SlotCheck, slotCheckHasClash(), SlotEligibility

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 89 - "auth.controller.ts"
Cohesion: 0.22
Nodes (9): AuthTokenResponseDto, ChangePasswordDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto (+1 more)

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.27
Nodes (7): AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, TECHNICIAN_PART_REQUEST_STATUSES

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 99 - "branch-scope.guard.ts"
Cohesion: 0.13
Nodes (7): @nestjs/core, ROLES_KEY, BRANCH_SCOPE_KEY, BranchScopeGuard, RECORDS, RecordScopeGuard, ScopedRequest

### Community 100 - "service-performance-summary.schema.ts"
Cohesion: 0.21
Nodes (11): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdown, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdown, ServicePerformanceMetricBreakdownSchema (+3 more)

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.15
Nodes (8): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), TECHNICIAN_OMIT_BOOKING_FIELDS, SlotShift

### Community 104 - "appliance-types.ts"
Cohesion: 0.40
Nodes (5): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory()

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "technicians.service.ts"
Cohesion: 0.12
Nodes (6): LIVE_JOB_STATUSES, liveJobQuery(), OnboardingAnalyticsService, VerificationDocument, VerificationDocumentDocument, EMPLOYMENT_TYPES

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 111 - "case-promise.dto.ts"
Cohesion: 0.24
Nodes (13): OWNER_ROLES, StaffRole, CasePromiseQueryDto, CreateCasePromiseDto, LogContactDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES (+5 more)

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "SettlementsService"
Cohesion: 0.10
Nodes (7): SettlementsController, businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), SettlementsService, windowForBusinessDate()

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "mongoose"
Cohesion: 0.09
Nodes (21): mongoose, MoneyModule, BankLine, BankLineDocument, BankLineMatch, BankLineMatchSchema, BankLineSchema, CashHandover (+13 more)

### Community 122 - "people.service.spec.ts"
Cohesion: 0.22
Nodes (6): AvailabilitySchema, AvailabilityWindowSchema, CLOCK_EVENT_TYPES, ClockEvent, ClockEventDocument, ClockEventSchema

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 135 - "BranchReportService"
Cohesion: 0.26
Nodes (4): BranchReportService, eitherForm(), istStart(), paise()

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 153 - "notifications.service.ts"
Cohesion: 0.28
Nodes (3): Notification, NotificationDocument, NotificationSchema

### Community 154 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 157 - "branchFilter"
Cohesion: 0.18
Nodes (6): branchFilter(), CaseDeskService, dayLabel(), plain(), readable(), ErpService

### Community 158 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 162 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

### Community 170 - "ops-queue.service.ts"
Cohesion: 0.11
Nodes (13): OPS_PENDING_REASONS, OpsQueueScheduler, NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, OpsSettingsService (+5 more)

### Community 182 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 184 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 199 - "FeedbackController"
Cohesion: 0.06
Nodes (4): FeedbackFollowUpQueryDto, SubmitFeedbackDto, FeedbackController, FeedbackService

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 202 - "job-completion.service.ts"
Cohesion: 0.10
Nodes (14): omitTechnicianForbiddenBookingFields(), stripFixxerCodeSecrets(), revMatch(), CollectedPayment, assertAssignmentAccepted(), resolveTechnicianId(), technicianIdQuery(), categoriesForServiceSlug() (+6 more)

### Community 203 - "PeopleService"
Cohesion: 0.05
Nodes (13): PeopleController, AdminPunchDto, CorrectTimesheetDto, DeclareAvailabilityDto, PublishShiftDto, PUNCH_TYPES, ReasonedDto, RejectPunchDto (+5 more)

## Knowledge Gaps
- **34 isolated node(s):** `DISPUTED`, `MATCHED`, `PENDING`, `FIXXER_LOCKED`, `CONTACTED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1256 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **118 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `bookings.service.ts`, `technician-onboarding.service.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `shop.spec.ts`, `appliance.dto.ts`, `erp.service.ts`, `fixxer-code.ts`, `leads.service.ts`, `PayService`, `technician-engine.ts`, `@nestjs/swagger`, `admin.controller.ts`, `visits.service.ts`, `notifications.service.ts`, `dependencies`, `UsersService`, `search.module.ts`, `bill-email.service.ts`, `PartOrdersService`, `settlement.ts`, `ops-queue.service.ts`, `StaffController`, `AuthService`, `stock.service.ts`, `technician-jobs.controller.ts`, `wishlist.dto.ts`, `settlements.service.spec.ts`, `shop.module.ts`, `bookings.controller.ts`, `job-completion.service.ts`, `TechnicianScheduleService`, `booking.schema.ts`, `TechnicianEngineService`, `app.controller.ts`, `auth.controller.ts`, `@nestjs/schedule`, `branch-scope.guard.ts`, `OffersService`, `technicians.service.ts`, `case-promise.dto.ts`, `mongoose`, `AddCartItemDto`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `DISPUTED`, `MATCHED`, `PENDING` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `technician-onboarding.service.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `@nestjs/common`, `shop.spec.ts`, `appliance.dto.ts`, `erp.service.ts`, `leads.service.ts`, `PayService`, `visits.service.ts`, `cart.schema.ts`, `notifications.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `PartOrdersService`, `settlement.ts`, `ops-queue.service.ts`, `stock.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `seed-admin.js`, `TechniciansService`, `appliance.schema.ts`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `settlements.service.spec.ts`, `shop.module.ts`, `dotenv`, `seed-spare-parts-v2.js`, `job-completion.service.ts`, `booking.schema.ts`, `TechnicianEngineService`, `seed-spare-parts.js`, `seed.js`, `branch-scope.guard.ts`, `service-performance-summary.schema.ts`, `OffersService`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `technicians.service.ts`, `case-promise.dto.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `people.service.spec.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08311403508771929 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/swagger` to `AdminController`, `ShopPartHelpController`, `AppliancesController`, `JobPaymentAdminController`, `leads.service.ts`, `PayService`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `CustomerAppliancesService`, `CasePromiseController`, `AdminPartRequestsController`, `EmailPreviewController`, `Param`, `StaffController`, `TechniciansService`, `BranchScopedRequest`, `PerformanceSummaryController`, `UpdateOpsPendingWorkDto`, `FeedbackController`, `PeopleService`, `MoneyService`, `StockService`, `ServicesService`, `VisitsController`, `OffersService`, `SettlementsService`, `.update`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `technician-onboarding.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10153846153846154 - nodes in this community are weakly interconnected._